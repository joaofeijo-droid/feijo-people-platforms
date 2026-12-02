import * as Dialog from "@radix-ui/react-dialog";
import { useEffect, useState } from "react";
import { brand, siteNav } from "@/components/portfolio/data";
import { Wordmark } from "./Wordmark";

/** Rola até a seção sem deixar o scroll-lock do Dialog atrapalhar e mantém o hash na URL. */
function goTo(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ block: "start" });
  history.replaceState(null, "", `#${id}`);
}

function useActiveSection(ids: readonly string[]) {
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    const els = ids.map((id) => document.getElementById(id)).filter((e): e is HTMLElement => !!e);
    const io = new IntersectionObserver(
      (entries) => {
        // a seção que cruza a faixa de leitura (35%–55% da tela) é a ativa
        const hit = entries.find((e) => e.isIntersecting);
        if (hit) setActive(hit.target.id);
        else if (window.scrollY < window.innerHeight * 0.5) setActive(null);
      },
      { rootMargin: "-35% 0px -55% 0px" },
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [ids]);
  return active;
}

const ids = siteNav.map((n) => n.id);

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useActiveSection(ids);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header
      data-scrolled={scrolled}
      className="no-print fixed inset-x-0 top-0 z-50 border-b border-transparent transition-[background-color,border-color,backdrop-filter] duration-300 data-[scrolled=true]:border-border data-[scrolled=true]:bg-background/80 data-[scrolled=true]:backdrop-blur-md"
    >
      <div className="mx-auto grid h-16 max-w-[1800px] grid-cols-[1fr_auto] items-center gap-6 px-6 md:h-[4.5rem] lg:grid-cols-[1fr_auto_1fr] lg:px-10">
        <a
          href="#topo"
          aria-label="FEIJÓ — início"
          className="h-in justify-self-start"
          style={{ "--d": "0ms" } as React.CSSProperties}
        >
          <Wordmark />
        </a>

        <p
          className="h-in hidden font-display text-[0.75rem] font-medium tracking-[0.14em] text-muted-foreground lg:block"
          style={{ "--d": "120ms" } as React.CSSProperties}
        >
          {brand.edition}
        </p>

        <nav
          aria-label="Principal"
          className="h-in hidden items-center gap-8 justify-self-end md:flex"
          style={{ "--d": "200ms" } as React.CSSProperties}
        >
          {siteNav.map((n) => (
            <a
              key={n.id}
              href={`#${n.id}`}
              aria-current={active === n.id}
              className="fx-link font-display text-[0.8125rem] font-medium tracking-[0.02em]"
            >
              {n.label}
            </a>
          ))}
        </nav>

        <Dialog.Root open={open} onOpenChange={setOpen}>
          <Dialog.Trigger asChild>
            <button
              type="button"
              className="min-h-11 justify-self-end px-1 font-display text-[0.8125rem] font-semibold tracking-[0.12em] text-foreground md:hidden"
            >
              MENU
            </button>
          </Dialog.Trigger>
          <Dialog.Portal>
            <Dialog.Content
              aria-describedby={undefined}
              className="menu-sheet fixed inset-0 z-[60] flex flex-col bg-background px-6 pb-8 pt-0 outline-none"
            >
              <Dialog.Title className="sr-only">Menu de navegação</Dialog.Title>
              <div className="flex h-16 items-center justify-between">
                <Wordmark />
                <Dialog.Close className="min-h-11 px-1 font-display text-[0.8125rem] font-semibold tracking-[0.12em] text-foreground">
                  FECHAR
                </Dialog.Close>
              </div>
              <nav
                aria-label="Principal"
                className="mt-8 flex flex-1 flex-col border-t border-border"
              >
                {siteNav.map((n) => (
                  <a
                    key={n.id}
                    href={`#${n.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      setOpen(false);
                      window.setTimeout(() => goTo(n.id), 240);
                    }}
                    className="flex min-h-[4.5rem] flex-1 items-center border-b border-border font-display text-[clamp(2.5rem,13vw,4.5rem)] font-bold uppercase leading-none tracking-[-0.035em] text-foreground active:text-primary-soft"
                  >
                    {n.label}
                  </a>
                ))}
              </nav>
              <p className="mt-6 font-display text-[0.75rem] tracking-[0.14em] text-muted-foreground">
                {brand.edition} · {brand.place}
              </p>
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>
      </div>
    </header>
  );
}
