import { beforeEach, describe, expect, it, vi } from 'vitest';

async function consent() {
  vi.resetModules();
  return import('@/lib/consent');
}

beforeEach(() => {
  localStorage.clear();
  vi.unstubAllGlobals();
  Object.defineProperty(navigator, 'globalPrivacyControl', { value: false, configurable: true });
});

describe('Advertising permission', () => {
  it('blocks an unanswered visitor in a consent region', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response(`h=${location.hostname}\nloc=DE\n`)));
    expect(await (await consent()).canTrack('advertising')).toBe(false);
  });
  it('permits ordinary measurement in Brazil without a refusal', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response(`h=${location.hostname}\nloc=BR\n`)));
    expect(await (await consent()).canTrack('advertising')).toBe(true);
  });
  it('blocks measurement when location lookup fails', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('Unavailable')));
    expect(await (await consent()).canTrack('advertising')).toBe(false);
  });
  it('does not treat analytics acceptance as advertising acceptance', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('Unavailable')));
    const c = await consent();
    c.saveChoices({ analytics: 'granted' });
    expect(await c.canTrack('advertising')).toBe(false);
  });
  it('blocks a refusal even outside consent regions', async () => {
    const c = await consent();
    c.saveChoices({ advertising: 'denied' });
    expect(await c.canTrack('advertising')).toBe(false);
  });
  it('lets a visitor accept then withdraw advertising permission', async () => {
    const c = await consent();
    c.saveChoices({ advertising: 'granted' });
    expect(await c.canTrack('advertising')).toBe(true);
    c.saveChoices({ advertising: 'denied' });
    expect(await c.canTrack('advertising')).toBe(false);
  });
  it('honors Global Privacy Control over acceptance', async () => {
    const c = await consent();
    c.saveChoices({ advertising: 'granted' });
    Object.defineProperty(navigator, 'globalPrivacyControl', { value: true, configurable: true });
    expect(await c.canTrack('advertising')).toBe(false);
  });
  it('retains a refusal made while a location check is pending', async () => {
    let finish: ((value: Response) => void) | undefined;
    vi.stubGlobal('fetch', vi.fn(() => new Promise<Response>((resolve) => { finish = resolve; })));
    const c = await consent();
    const permission = c.canTrack('advertising');
    c.saveChoices({ advertising: 'denied' });
    finish?.(new Response(`h=${location.hostname}\nloc=BR\n`));
    expect(await permission).toBe(false);
  });
});
it('installs GTM once after advertising permission and leaves Meta to the container', async () => {
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response(`h=${location.hostname}\nloc=DE\n`)));
  const c = await consent();
  const { startTracking } = await import('@/lib/tracking');
  const stop = startTracking();
  try {
    expect(document.getElementById('multirank-gtm')).toBeNull();
    c.saveChoices({ advertising: 'granted' });
    await vi.waitFor(() => expect(document.querySelectorAll('#multirank-gtm')).toHaveLength(1));
    c.saveChoices({ advertising: 'granted' });
    await Promise.resolve();
    expect(document.querySelectorAll('#multirank-gtm')).toHaveLength(1);
    expect(document.getElementById('multirank-meta')).toBeNull();
    expect(window.fbq).toBeUndefined();
  } finally {
    stop();
    document.getElementById('multirank-gtm')?.remove();
  }
});
