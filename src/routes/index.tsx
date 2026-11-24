import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import {
  ArrowRight, ArrowDown, Trophy, Layers, BarChart3, TrendingUp, Medal, History, ListOrdered, Plus,
  UserPlus, Settings2, Swords, BookMarked,
} from "lucide-react";
import logo from "@/assets/multirank-logo.webp.asset.json";
import athlete from "@/assets/hero-athlete.webp.asset.json";
import shotHome from "@/assets/product-home.webp.asset.json";
import shotSeason from "@/assets/product-season.webp.asset.json";

const SIGNUP = "https://app.multirank.com.br/app/auth/cadastro.asp";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "MultiRank — Teste grátis por 7 dias para ligas de tênis" },
      { name: "description", content: "A MultiRank organiza ligas, temporadas e rodadas, mantém o ranking atualizado e guarda a história de cada jogador." },
      { property: "og:title", content: "MultiRank — Sua liga de tênis, organizada do começo ao fim." },
      { property: "og:description", content: "Teste grátis por 7 dias. Ligas, temporadas, rodadas e ranking em um só lugar." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function useInView<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [inView, set] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e?.isIntersecting) { set(true); io.disconnect(); } }, { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, inView] as const;
}

function Reveal({ children, delay = 0, className = "", scale = false, as: Tag = "div" }: { children: ReactNode; delay?: number; className?: string; scale?: boolean; as?: "div" | "li" | "h1" | "h2" | "p" }) {
  const [ref, inView] = useInView<HTMLDivElement>();
  const C = Tag as "div";
  return (
    <C ref={ref} style={{ "--d": `${delay}ms` } as CSSProperties} className={`${scale ? "reveal-scale" : "reveal"} ${inView ? "in" : ""} ${className}`}>
      {children}
    </C>
  );
}

function CTA({ children, variant = "primary", className = "" }: { children: ReactNode; variant?: "primary" | "white"; className?: string }) {
  const base = "group inline-flex whitespace-nowrap h-14 items-center justify-center gap-3 rounded-full pl-7 pr-2 text-base font-semibold transition-all duration-300 hover:-translate-y-[3px]";
  const v = variant === "white"
    ? "h-[60px] bg-on-dark text-brand animate-pulse-glow hover:shadow-glow"
    : "bg-brand text-primary-foreground hover:shadow-glow";
  return (
    <a href={SIGNUP} className={`${base} ${v} ${className}`}>
      {children}
      <span className={`grid size-10 place-items-center rounded-full ${variant === "white" ? "bg-brand text-on-dark" : "bg-on-dark text-brand"}`}>
        <ArrowRight className="size-5 transition-transform duration-300 group-hover:translate-x-1" />
      </span>
    </a>
  );
}

function Eyebrow({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] ${dark ? "text-on-dark-muted" : "text-brand"}`}>
      <span className="h-[3px] w-7 rounded-full bg-brand" />
      {children}
    </span>
  );
}

function SectionTitle({ children, dark = false, className = "" }: { children: ReactNode; dark?: boolean; className?: string }) {
  return (
    <h2 className={`flex gap-4 text-3xl font-extrabold leading-[1.1] md:text-5xl ${dark ? "text-on-dark" : "text-navy-deep"} ${className}`}>
      <span className="mt-[0.55em] h-[3px] w-7 shrink-0 rounded-full bg-brand" />
      <span>{children}</span>
    </h2>
  );
}

function BrowserFrame({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  return (
    <div className={`overflow-hidden rounded-2xl border-[3px] border-navy-deep bg-navy-deep shadow-screen ${className}`}>
      <div className="flex items-center gap-1.5 px-3 py-2">
        <span className="size-2.5 rounded-full bg-on-dark/30" />
        <span className="size-2.5 rounded-full bg-on-dark/30" />
        <span className="size-2.5 rounded-full bg-on-dark/30" />
        <span className="ml-3 h-4 flex-1 rounded-full bg-on-dark/10" />
      </div>
      <img src={src} alt={alt} loading="lazy" className="block w-full rounded-b-xl bg-background" />
    </div>
  );
}

function Header() {
  return (
    <header className="absolute inset-x-0 top-0 z-30">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 md:px-10">
        <a href="#" className="rounded-xl bg-on-dark px-3 py-2"><img src={logo.url} alt="MultiRank" className="h-6 md:h-7" /></a>
        <a href={SIGNUP} className="rounded-xl bg-brand px-5 py-3 text-sm font-semibold text-primary-foreground transition hover:-translate-y-0.5 hover:shadow-glow">Testar 7 dias grátis</a>
      </div>
    </header>
  );
}

function Hero() {
  const headline = ["Sua liga de tênis,", "organizada do", "começo ao fim."];
  return (
    <section className="relative isolate overflow-hidden bg-hero pb-20 pt-32 md:min-h-screen md:pb-24 md:pt-40">
      <div className="court-lines absolute inset-0 -z-10" />
      <img src={athlete.url} alt="" aria-hidden className="absolute inset-y-0 right-0 -z-10 hidden h-full w-[55%] object-cover object-left opacity-25 mix-blend-luminosity lg:block [mask-image:linear-gradient(90deg,transparent,black_40%)]" />
      <Trophy aria-hidden strokeWidth={1} className="absolute right-[8%] top-1/2 -z-10 size-[520px] -translate-y-1/2 text-on-dark opacity-[0.08]" />
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 md:px-10 lg:grid-cols-[48fr_52fr]">
        <div>
          <Reveal><Eyebrow dark>Teste grátis por 7 dias · Ligas de tênis</Eyebrow></Reveal>
          <h1 className="mt-6 text-[2.3rem] font-black leading-[1.03] text-on-dark md:text-6xl xl:text-[4rem]">
            {headline.map((l, i) => (
              <Reveal key={l} delay={100 + i * 100}><span className="block">{l}</span></Reveal>
            ))}
          </h1>
          <Reveal delay={450}>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-on-dark-muted">
              A MultiRank organiza ligas, temporadas e rodadas, mantém o ranking atualizado e guarda a história de cada jogador. Para o jogador, é grátis acompanhar a competição.
            </p>
          </Reveal>
          <Reveal delay={550}>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
              <div className="relative">
                <CTA className="w-full sm:w-auto">Começar meus 7 dias grátis</CTA>
                <span className="absolute -right-3 -top-3 rotate-6 rounded-full border-2 border-navy bg-on-dark px-2.5 py-1 text-[10px] font-extrabold tracking-wider text-brand">7 DIAS GRÁTIS</span>
              </div>
              <a href="#como-funciona" className="inline-flex h-14 whitespace-nowrap items-center justify-center gap-2 rounded-full border border-on-dark/30 px-7 font-semibold text-on-dark transition hover:bg-on-dark/10">
                Ver como funciona <ArrowDown className="size-4 animate-scroll-hint" />
              </a>
            </div>
            <p className="mt-4 text-sm text-on-dark-muted">7 dias grátis para testar com a sua liga.</p>
          </Reveal>
        </div>
        <Reveal delay={650} scale>
          <div className="animate-float-tilt">
            <BrowserFrame src={shotSeason.url} alt="Visão da competição: ranking da liga, participantes e rodada atual" />
          </div>
          <p className="mt-5 text-center text-sm font-medium text-on-dark-muted">Visão da competição</p>
        </Reveal>
      </div>
    </section>
  );
}

const needs = [
  "Ligas, torneios, temporadas, classes e rodadas",
  "Participantes, confrontos e resultados no mesmo lugar",
  "Ranking atualizado e fácil de entender",
  "Histórico, estatísticas e evolução por temporada de cada jogador",
  "Conquistas, marcos e recordes na carreira do jogador",
  "Visão da competição e visão do atleta",
];

function Needs() {
  const ref = useRef<HTMLDivElement>(null);
  const [off, setOff] = useState(0);
  useEffect(() => {
    const on = () => {
      const r = ref.current?.getBoundingClientRect();
      if (r) setOff(Math.max(-1, Math.min(1, (window.innerHeight / 2 - r.top - r.height / 2) / window.innerHeight)));
    };
    on(); window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <section className="relative bg-background py-24 md:py-32">
      <div className="dots-light pointer-events-none absolute right-0 top-0 h-64 w-64 opacity-70" />
      <div className="mx-auto grid max-w-7xl gap-16 px-5 md:px-10 lg:grid-cols-2">
        <div>
          <Reveal>
            <SectionTitle>Tudo que a sua liga de tênis precisa. <span className="underline-draw text-brand">Nada de planilha.</span></SectionTitle>
          </Reveal>
          <Reveal delay={100}><p className="mt-6 max-w-lg text-lg text-muted-foreground">Você organiza a competição com menos esforço. Quem joga acompanha a competição de graça.</p></Reveal>
          <ul className="mt-10 space-y-3">
            {needs.map((n, i) => (
              <Reveal as="li" key={n} delay={150 + i * 80}>
                <div className="flex items-center gap-4 rounded-xl border border-border bg-card px-4 py-3.5 transition hover:border-brand/40 hover:bg-brand-soft">
                  <span className="plus-dot grid size-8 shrink-0 place-items-center rounded-full border border-brand/40 text-brand" style={{ "--d": `${i * 80}ms` } as CSSProperties}>
                    <Plus className="size-4" />
                  </span>
                  <span className="font-medium text-navy-deep">{n}</span>
                </div>
              </Reveal>
            ))}
          </ul>
          <Reveal delay={700} className="mt-10"><CTA>Criar minha liga</CTA></Reveal>
        </div>
        <div ref={ref} className="lg:sticky lg:top-24 lg:self-start">
          <div className="relative pb-10 pt-4 lg:h-[560px]">
            <Reveal scale className="relative lg:absolute lg:right-0 lg:top-0 lg:w-[78%]" delay={100}>
              <div style={{ transform: `translateY(${off * -30}px)` }} className="transition-transform duration-100">
                <BrowserFrame src={shotHome.url} alt="Visão do atleta" />
                <span className="absolute -top-4 left-6 rounded-full bg-navy px-4 py-1.5 text-xs font-semibold text-on-dark shadow-screen">A visão de quem joga.</span>
              </div>
            </Reveal>
            <Reveal scale className="relative -mt-6 lg:absolute lg:bottom-0 lg:left-0 lg:mt-0 lg:w-[80%]" delay={250}>
              <div style={{ transform: `translateY(${off * 30}px)` }} className="transition-transform duration-100">
                <BrowserFrame src={shotSeason.url} alt="Visão da competição" />
                <span className="absolute -top-4 left-6 rounded-full bg-brand px-4 py-1.5 text-xs font-semibold text-primary-foreground shadow-glow">A visão de quem organiza.</span>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

const why = [
  { t: "Tudo em um só lugar", d: "Ligas, participantes, rodadas, confrontos e rankings em um único ambiente.", I: Trophy },
  { t: "O ranking acompanha a competição", d: "A classificação é atualizada conforme o andamento da competição, e cada jogador consulta a sua posição.", I: BarChart3 },
  { t: "O jogador ganha uma carreira", d: "Histórico, conquistas e marcos atravessam as temporadas, e isso aumenta o envolvimento dele com a sua liga.", I: TrendingUp },
];

function Why() {
  return (
    <section className="relative isolate overflow-hidden bg-navy-deep py-24 md:py-32">
      <div className="court-lines absolute inset-0 -z-10" />
      <div className="absolute -left-40 top-0 -z-10 size-[500px] rounded-full bg-brand/25 blur-[120px]" />
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <Reveal><SectionTitle dark className="max-w-3xl">Por que a MultiRank foi feita para quem organiza liga</SectionTitle></Reveal>
        <div className="mt-16 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 md:grid md:grid-cols-3 md:overflow-visible">
          {why.map(({ t, d, I }, i) => (
            <Reveal key={t} delay={i * 120} className="min-w-[82%] snap-center md:min-w-0">
              <div className="group glass relative h-full overflow-hidden rounded-2xl p-8 pt-10 transition-all duration-300 hover:-translate-y-1.5 hover:border-brand hover:shadow-glow">
                <span className="pointer-events-none absolute -right-2 -top-6 text-[9rem] font-black leading-none text-on-dark/[0.07]">0{i + 1}</span>
                <span className="grid size-16 place-items-center rounded-2xl border border-brand/40 bg-brand/15 text-brand">
                  <I strokeWidth={1.4} className="icon-wiggle size-9 animate-icon-bob" style={{ animationDelay: `${i * 0.4}s` }} />
                </span>
                <h3 className="mt-7 text-xl font-bold text-on-dark">{t}</h3>
                <p className="mt-3 leading-relaxed text-on-dark-muted">{d}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={400} className="mt-14"><CTA>Quero isso na minha liga</CTA></Reveal>
      </div>
    </section>
  );
}

const steps = [
  { t: "Comece o teste.", d: "Use a MultiRank grátis por 7 dias.", I: UserPlus, img: shotHome.url },
  { t: "Monte a sua liga.", d: "Você cria ligas, temporadas, classes e rodadas e coloca os participantes.", I: Settings2, img: shotSeason.url },
  { t: "O jogo acontece e o ranking acompanha.", d: "Confrontos e resultados ficam no mesmo lugar, e a classificação é atualizada e fácil de entender para os jogadores.", I: Swords, img: shotSeason.url },
  { t: "A história fica guardada.", d: "Histórico, conquistas, marcos e evolução por temporada em cada carreira.", I: BookMarked, img: shotHome.url },
];

function How() {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLDivElement | null)[]>([]);
  const wrap = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const on = () => {
      const mid = window.innerHeight * 0.55;
      let a = 0;
      refs.current.forEach((el, i) => { if (el && el.getBoundingClientRect().top < mid) a = i; });
      setActive(a);
      const r = wrap.current?.getBoundingClientRect();
      if (r) setProgress(Math.max(0, Math.min(1, (mid - r.top) / r.height)));
    };
    on(); window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <section id="como-funciona" className="relative scroll-mt-4 border-y border-border bg-secondary py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <Reveal><SectionTitle>Como a MultiRank funciona, em quatro etapas</SectionTitle></Reveal>
        <Reveal delay={100}><p className="ml-11 mt-5 text-lg text-muted-foreground">Duas visões na mesma plataforma: a do organizador e a do jogador.</p></Reveal>
        <div className="mt-16 grid gap-12 lg:grid-cols-2">
          <div ref={wrap} className="relative">
            <div className="absolute bottom-6 left-[27px] top-6 w-[2px] bg-border" />
            <div className="absolute left-[27px] top-6 w-[2px] bg-brand transition-[height] duration-200" style={{ height: `calc(${progress * 100}% - 48px)` }} />
            {steps.map(({ t, d, I, img }, i) => (
              <div key={t} ref={(el) => { refs.current[i] = el; }} className={`relative pb-14 pl-20 transition-opacity duration-500 lg:min-h-[38vh] ${active === i ? "opacity-100" : "lg:opacity-60"}`}>
                <span className={`absolute left-0 top-0 grid size-14 place-items-center rounded-full border-2 text-lg font-bold transition-all duration-500 ${active >= i ? "border-brand bg-brand text-primary-foreground shadow-glow" : "border-border bg-background text-brand"}`}>{i + 1}</span>
                <Reveal>
                  <I strokeWidth={1.5} className="mb-3 size-7 text-brand animate-icon-bob" />
                  <h3 className="text-2xl font-bold text-navy-deep">{i + 1}. {t}</h3>
                  <p className="mt-2 max-w-md text-muted-foreground">{d}</p>
                </Reveal>
                <Reveal scale className="mt-6 lg:hidden"><BrowserFrame src={img} alt={t} /></Reveal>
              </div>
            ))}
          </div>
          <div className="hidden lg:block">
            <div className="sticky top-28">
              <div className="relative">
                {steps.map((s, i) => (
                  <div key={s.t} className={`transition-all duration-700 ${i === 0 ? "relative" : "absolute inset-0"} ${active === i ? "scale-100 opacity-100" : "pointer-events-none scale-[0.96] opacity-0"}`}>
                    <BrowserFrame src={s.img} alt={s.t} />
                  </div>
                ))}
              </div>
              <div className="mt-6 flex justify-center gap-2">
                {steps.map((s, i) => <span key={s.t} className={`h-1.5 rounded-full transition-all duration-500 ${active === i ? "w-10 bg-brand" : "w-4 bg-border"}`} />)}
              </div>
            </div>
          </div>
        </div>
        <Reveal className="mt-4 flex justify-center"><CTA>Montar a minha liga agora</CTA></Reveal>
      </div>
    </section>
  );
}

const playerItems = [
  { t: "Posição no ranking da liga", I: ListOrdered },
  { t: "Histórico, estatísticas e evolução por temporada", I: History },
  { t: "Conquistas, marcos e recordes na carreira", I: Medal },
];

function Players() {
  return (
    <section className="relative isolate overflow-hidden bg-player py-24 md:py-32">
      <div className="court-lines absolute inset-0 -z-10" />
      <Trophy aria-hidden strokeWidth={1} className="absolute right-[10%] top-1/2 -z-10 size-[480px] -translate-y-1/2 text-on-dark opacity-[0.08]" />
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 md:px-10 lg:grid-cols-2">
        <div>
          <Reveal><Eyebrow dark>Para quem joga</Eyebrow></Reveal>
          <Reveal delay={100}>
            <h2 className="mt-5 text-3xl font-extrabold leading-[1.1] text-on-dark md:text-5xl">Quem joga acompanha <span className="underline-draw">de graça</span> e constrói a sua carreira.</h2>
          </Reveal>
          <Reveal delay={200}><p className="mt-6 max-w-lg text-lg text-on-dark-muted">Na MultiRank, cada jogador acompanha a sua posição no ranking e guarda a própria história. Isso aumenta o envolvimento dele com a sua liga.</p></Reveal>
          <ul className="mt-9 space-y-4">
            {playerItems.map(({ t, I }, i) => (
              <Reveal as="li" key={t} delay={300 + i * 100}>
                <div className="flex items-center gap-4">
                  <span className="glass grid size-11 place-items-center rounded-xl text-on-dark"><I strokeWidth={1.5} className="size-5 animate-icon-bob" style={{ animationDelay: `${i * 0.3}s` }} /></span>
                  <span className="font-medium text-on-dark">{t}</span>
                </div>
              </Reveal>
            ))}
          </ul>
          <Reveal delay={650} className="mt-10"><CTA className="w-full sm:w-auto">Dar carreira aos meus jogadores</CTA></Reveal>
        </div>
        <Reveal scale delay={200}>
          <div className="animate-float-tilt-r">
            <BrowserFrame src={shotHome.url} alt="Visão do atleta: posição no ranking, jogos, resultados recentes, histórico e conquistas" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Final() {
  return (
    <section className="relative isolate overflow-hidden bg-final py-28 text-center md:py-40">
      <div className="court-lines absolute inset-0 -z-10 [mask-image:radial-gradient(circle,black,transparent_70%)]" />
      <Reveal className="absolute -right-24 bottom-0 -z-10">
        <Trophy aria-hidden strokeWidth={1} className="animate-rise-slow size-[560px] text-on-dark opacity-[0.12]" />
      </Reveal>
      <div className="mx-auto max-w-3xl px-5">
        <Reveal><h2 className="text-4xl font-black leading-[1.05] text-on-dark md:text-7xl">Sua liga começa aqui.</h2></Reveal>
        <Reveal delay={150} className="mt-10"><CTA variant="white">Começar meu teste de 7 dias</CTA></Reveal>
        <Reveal delay={300}><p className="mx-auto mt-6 max-w-md text-on-dark-muted">7 dias grátis para testar com a sua liga. Para o jogador, é grátis acompanhar a competição.</p></Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer id="rodape" className="bg-navy-deep py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 md:flex-row md:px-10">
        <span className="rounded-lg bg-on-dark px-3 py-1.5"><img src={logo.url} alt="MultiRank" className="h-5" /></span>
        <p className="text-sm text-on-dark-muted">© 2026 MultiRank. Todos os direitos reservados.</p>
      </div>
    </footer>
  );
}

function MobileBar() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => {
      const f = document.getElementById("rodape")?.getBoundingClientRect().top ?? 9e9;
      const finalTop = f - window.innerHeight * 1.2;
      setShow(window.scrollY > window.innerHeight * 0.9 && finalTop > 0);
    };
    on(); window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <div className={`fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 p-3 backdrop-blur transition-transform duration-300 md:hidden ${show ? "translate-y-0" : "translate-y-full"}`}>
      <CTA className="w-full">Começar meus 7 dias grátis</CTA>
    </div>
  );
}

function Index() {
  return (
    <main className="overflow-x-clip">
      <Header />
      <Hero />
      <Needs />
      <Why />
      <How />
      <Players />
      <Final />
      <Footer />
      <MobileBar />
    </main>
  );
}
