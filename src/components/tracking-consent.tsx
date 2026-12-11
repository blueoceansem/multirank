import { useEffect, useState } from 'react';
import { Link } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Switch } from '@/components/ui/switch';
import { onConsentChange, readChoice, saveChoices } from '@/lib/consent';
import { startTracking } from '@/lib/tracking';

export function TrackingConsent() {
  const [open, setOpen] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [advertising, setAdvertising] = useState(false);
  const [privacySignal, setPrivacySignal] = useState(false);
  useEffect(() => startTracking(), []);
  useEffect(() => {
    const refresh = () => {
      setAnalytics(readChoice('analytics') === 'granted');
      setAdvertising(readChoice('advertising') === 'granted');
      setPrivacySignal((navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true);
    };
    refresh();
    return onConsentChange(refresh);
  }, []);
  const save = (a: boolean, m: boolean) => {
    saveChoices({ analytics: a ? 'granted' : 'denied', advertising: m ? 'granted' : 'denied' });
    // Preserve the notice alongside the shared module's timestamped per-purpose choices.
    try {
      const previous = JSON.parse(localStorage.getItem('multirank-consent-evidence') ?? '[]') as unknown[];
      localStorage.setItem('multirank-consent-evidence', JSON.stringify([...previous, {
        at: new Date().toISOString(), actor: 'visitor', notice: 'multirank-privacy-2026-12-11',
        analytics: a && !privacySignal, advertising: m && !privacySignal,
        source: 'cookie-settings',
      }]));
    } catch { /* Tracking remains governed by the shared permission module. */ }
    setOpen(false);
  };
  return <>
    <div className="border-t border-border bg-background px-5 py-4 text-center text-sm">
      <Link to="/privacidade" className="text-primary underline underline-offset-4">Política de privacidade</Link>
      <Button variant="link" onClick={() => setOpen(true)}>Configurações de cookies</Button>
    </div>
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="max-h-[90dvh] w-[calc(100%-2rem)] overflow-y-auto rounded-lg">
        <DialogTitle>Configurações de cookies</DialogTitle>
        <DialogDescription>Contamos visitas sem identificar você. Com sua permissão, também medimos cliques e utilizamos cookies de publicidade. Isso ajuda a melhorar o site e medir nossa publicidade.</DialogDescription>
        <Link to="/privacidade" onClick={() => setOpen(false)} className="text-sm text-primary underline">Leia a política de privacidade</Link>
        {privacySignal && <p className="text-sm text-muted-foreground">O sinal de privacidade do seu navegador se aplica. As opções estão desativadas.</p>}
        <div className="flex items-center justify-between border-b border-border py-3"><span>Necessários</span><span className="text-sm text-muted-foreground">Sempre ativos</span></div>
        <label className="flex items-center justify-between gap-4 py-3"><span>Análise, fornecida pela Lovable</span><Switch aria-label="Análise" checked={analytics} disabled={privacySignal} onCheckedChange={setAnalytics} /></label>
        <label className="flex items-center justify-between gap-4 py-3"><span>Publicidade, fornecida pelo Google e Meta</span><Switch aria-label="Publicidade" checked={advertising} disabled={privacySignal} onCheckedChange={setAdvertising} /></label>
        <div className="grid grid-cols-2 gap-3"><Button variant="outline" onClick={() => save(false, false)}>Rejeitar tudo</Button><Button variant="outline" onClick={() => save(true, true)}>Aceitar tudo</Button></div>
        <Button onClick={() => save(analytics, advertising)}>Salvar preferências</Button>
      </DialogContent>
    </Dialog>
  </>;
}
