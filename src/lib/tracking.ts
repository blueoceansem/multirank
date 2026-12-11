import { canTrack, onConsentChange, readChoice } from '@/lib/consent';

export const GTM_ID = 'GTM-W954BMTF';
export const META_PIXEL_ID = '2585788435167106';
type Pixel = ((...args: unknown[]) => void) & {
  callMethod?: (...args: unknown[]) => void;
  queue: unknown[][];
  push: Pixel;
  loaded: boolean;
  version: string;
};
declare global {
  interface Window {
    dataLayer: unknown[];
    gtag?: (...args: unknown[]) => void;
    fbq?: Pixel;
    _fbq?: Pixel;
  }
}

function installPixel() {
  if (!window.fbq) {
    const pixel = function (...args: unknown[]) {
      if (pixel.callMethod) pixel.callMethod.apply(pixel, args);
      else pixel.queue.push(args);
    } as Pixel;
    pixel.queue = [];
    pixel.push = pixel;
    pixel.loaded = true;
    pixel.version = '2.0';
    window.fbq = pixel;
    window._fbq = pixel;
    const script = document.createElement('script');
    script.id = 'multirank-meta';
    script.async = true;
    script.src = 'https://connect.facebook.net/en_US/fbevents.js';
    document.head.append(script);
  }
  window.fbq('consent', 'grant');
  window.fbq('init', META_PIXEL_ID, {}, { agent: 'lovable' });
  window.fbq('track', 'PageView');
}

function installGtm() {
  if (document.getElementById('multirank-gtm')) return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
  const script = document.createElement('script');
  script.id = 'multirank-gtm';
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`;
  document.head.append(script);
}

function clearAdvertisingCookies() {
  for (const name of ['_fbp', '_fbc']) {
    for (const domain of ['', location.hostname, `.${location.hostname.split('.').slice(-2).join('.')}`]) {
      document.cookie = `${name}=; Max-Age=0; path=/;${domain ? ` domain=${domain};` : ''}`;
    }
  }
}

/** One installation per document; refusal persists before reload removes arbitrary GTM tags. */
export function startTracking(): () => void {
  let disposed = false;
  let installed = Boolean(document.getElementById('multirank-gtm'));
  let revision = 0;
  const sync = async () => {
    const current = ++revision;
    const allowed = await canTrack('advertising');
    if (disposed || current !== revision) return;
    if (!allowed) {
      window.fbq?.('consent', 'revoke');
      clearAdvertisingCookies();
      if (installed) {
        window.gtag?.('consent', 'update', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
        location.reload();
      }
      return;
    }
    // Re-read immediately before loading, including choices made during the location lookup.
    if (readChoice('advertising') === 'denied' || installed) return;
    installed = true;
    window.gtag?.('consent', 'update', { ad_storage: 'granted', ad_user_data: 'granted', ad_personalization: 'granted' });
    installGtm();
    installPixel();
  };
  const unsubscribe = onConsentChange(() => { void sync(); });
  void sync();
  return () => { disposed = true; unsubscribe(); };
}
