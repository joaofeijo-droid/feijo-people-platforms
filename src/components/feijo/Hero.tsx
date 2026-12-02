import { useEffect, useRef, type CSSProperties } from "react";
import { brand, hero, platforms } from "@/components/portfolio/data";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { ActionLink } from "./ActionLink";
import { CobaltLattice } from "./CobaltLattice";

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;
const k = (v: number) => ({ "--k": v }) as CSSProperties;

function goTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ block: "start" });
  history.replaceState(null, "", `#${id}`);
}

/** Marca de registro (cruz) nos cantos da moldura técnica. */
function Reg({ className }: { className: string }) {
  return (
    <span aria-hidden className={`pointer-events-none absolute size-3 ${className}`}>
      <span className="absolute left-1/2 top-0 h-full w-px bg-primary-soft/60" />
      <span className="absolute left-0 top-1/2 h-px w-full bg-primary-soft/60" />
    </span>
  );
}

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const readout = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();

  // Progresso de scroll (0–1) como variável CSS: o parallax roda só em transform, sem re-render.
  useEffect(() => {
    const el = root.current;
    if (!el || reduced) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      el.style.setProperty(
        "--p",
        String(Math.min(1, Math.max(0, window.scrollY / window.innerHeight))),
      );
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [reduced]);

  const onReadout = (yaw: number, pitch: number) => {
    if (readout.current) {
      const f = (v: number) => (((v % 360) + 360) % 360).toFixed(1).padStart(5, "0");
      readout.current.textContent = `Y ${f(yaw)}°  X ${f(pitch)}°`;
    }
  };

  const platformCount = String(platforms.length).padStart(2, "0");

  return (
    <section
      ref={root}
      aria-labelledby="hero-title"
      className="no-print relative flex min-h-svh flex-col overflow-x-clip bg-background pt-16 md:pt-[4.5rem]"
    >
      {/* grid editorial de 12 colunas */}
      <div
        aria-hidden
        className="hero-grid pointer-events-none absolute inset-x-6 inset-y-0 lg:inset-x-10"
      />

      {/* objeto 3D: bloco em fluxo no mobile/tablet; absoluto à direita, sob o header, no desktop */}
      <div className="h-parallax pointer-events-none relative z-0 mx-auto -mb-12 -mt-1 aspect-square w-[min(66vw,19rem)] md:-mb-14 md:ml-auto md:mr-0 md:w-[min(56vw,26rem)] lg:absolute lg:-top-[4.5rem] lg:right-[-2vw] lg:mx-0 lg:mb-0 lg:mt-0 lg:w-[min(46vw,48rem)]">
        <div className="h-stage h-full w-full" style={d(240)}>
          <CobaltLattice className="size-full" reducedMotion={reduced} onReadout={onReadout} />
        </div>
      </div>

      {/* leitura técnica: ângulos ao vivo do objeto + localização */}
      <p
        aria-hidden
        className="h-in absolute bottom-[12.5rem] right-10 z-10 hidden text-right font-display text-[0.6875rem] leading-relaxed tabular-nums tracking-[0.08em] text-muted-foreground lg:block"
        style={d(900)}
      >
        <span ref={readout}>Y 035.6° X 026.4°</span>
        <br />
        {brand.place} · {brand.coords}
      </p>

      {/* moldura técnica */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-6 bottom-6 top-[calc(4.5rem+1rem)] hidden lg:block lg:inset-x-10"
      >
        <Reg className="-left-1.5 -top-1.5" />
        <Reg className="-right-1.5 -top-1.5" />
        <Reg className="-bottom-1.5 -left-1.5" />
        <Reg className="-bottom-1.5 -right-1.5" />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-[1800px] flex-1 flex-col justify-between gap-10 px-6 pb-8 pt-4 md:pt-10 lg:px-10">
        <div>
          <p
            className="h-in flex items-center gap-3 font-display text-[0.75rem] font-medium tracking-[0.14em] text-foreground md:text-[0.8125rem]"
            style={d(60)}
          >
            <span aria-hidden className="size-2 bg-primary" />
            {hero.identity}
          </p>

          <h1 id="hero-title" className="hero-title mt-6 text-foreground md:mt-8">
            {hero.lines.map((line, i) => (
              <span key={line} className="hero-line">
                <span className="hero-line-in" style={d(120 + i * 90)}>
                  <span className="hero-line-par" style={k(i === 0 ? -0.5 : 0.5)}>
                    {line}
                  </span>
                </span>
              </span>
            ))}
            <span className="hero-line text-primary">
              <span className="hero-line-in" style={d(120 + hero.lines.length * 90 + 40)}>
                <span className="hero-line-par" style={k(-1)}>
                  {hero.accent.map((w) => (
                    <span key={w} className="hero-br">
                      {w}
                    </span>
                  ))}
                </span>
              </span>
            </span>
          </h1>
        </div>

        <div className="grid items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p
              className="h-in max-w-[34ch] lg:max-w-[40ch] text-[1.0625rem] leading-relaxed text-muted-foreground md:text-lg"
              style={d(520)}
            >
              {hero.description}
            </p>
            <div className="h-in mt-6 flex flex-col gap-3 sm:mt-7 sm:flex-row" style={d(600)}>
              <ActionLink
                href={`#${hero.primary.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  goTo(hero.primary.id);
                }}
              >
                {hero.primary.label}
              </ActionLink>
              <ActionLink variant="ghost" onClick={() => window.print()}>
                {hero.secondary.label}
              </ActionLink>
            </div>
          </div>

          {/* indicadores + legenda do objeto */}
          <div
            className="h-in grid grid-cols-2 gap-x-6 border-t border-border pt-5 lg:col-span-7 lg:grid-cols-[auto_auto_1fr] lg:gap-x-12"
            style={d(700)}
          >
            <dl className="contents">
              <div className="flex flex-col">
                <dt className="order-2 mt-1 max-w-[16ch] text-[0.8125rem] leading-snug text-muted-foreground">
                  {hero.indicators.selectionsLabel}
                </dt>
                <dd className="order-1 font-display text-[2.5rem] font-bold leading-none tracking-[-0.05em] text-foreground tabular-nums md:text-5xl">
                  {hero.indicators.selections}
                </dd>
              </div>
              <div className="flex flex-col">
                <dt className="order-2 mt-1 max-w-[16ch] text-[0.8125rem] leading-snug text-muted-foreground">
                  {hero.indicators.platformsLabel}
                </dt>
                <dd className="order-1 font-display text-[2.5rem] font-bold leading-none tracking-[-0.05em] text-foreground tabular-nums md:text-5xl">
                  {platformCount}
                </dd>
              </div>
            </dl>
            <ul
              aria-label="Plataformas representadas no objeto"
              className="col-span-2 mt-6 grid grid-cols-2 gap-x-6 gap-y-1 border-t border-border pt-4 text-[0.75rem] text-muted-foreground lg:col-span-1 lg:mt-0 lg:justify-self-end lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0"
            >
              {platforms.map((p) => (
                <li key={p.id} className="flex gap-2">
                  <span className="font-display tabular-nums text-primary-soft">{p.index}</span>
                  <span className="truncate">{p.name}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
