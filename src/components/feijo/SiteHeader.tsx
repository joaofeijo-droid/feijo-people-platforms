import * as Dialog from "@radix-ui/react-dialog";
import { useEffect, useState } from "react";
import { headerCta, person, siteNav, waLink } from "@/components/portfolio/data";
import { ActionLink } from "./ActionLink";
import { BrandMark } from "./BrandMark";

function Logo() {
  return (
    <span className="flex items-center gap-3 text-lg font-extrabold tracking-tight">
      <BrandMark className="h-9 w-auto -rotate-6 text-lime" />
      {person.name}
    </span>
  );
}

const nav = [...siteNav, { label: "Contato", id: "contato" }];

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header
      data-scrolled={scrolled}
      className="on-dark fixed inset-x-0 top-0 z-50 text-white transition-colors duration-300 data-[scrolled=true]:bg-ink"
    >
      <div className="wrap flex h-[4.5rem] items-center justify-between gap-6">
        <a href="#topo" aria-label={`${person.name}, início`}>
          <Logo />
        </a>
        <nav aria-label="Principal" className="hidden items-center gap-7 md:flex">
          {siteNav.map((n) => (
            <a
              key={n.id}
              href={`#${n.id}`}
              className="py-2 font-semibold decoration-lime decoration-2 underline-offset-8 hover:underline"
            >
              {n.label}
            </a>
          ))}
          <ActionLink variant="lime" href="#contato" className="min-h-11 px-5">
            Contato
          </ActionLink>
        </nav>

        <Dialog.Root open={open} onOpenChange={setOpen}>
          <Dialog.Trigger className="min-h-11 px-1 font-bold md:hidden">Menu</Dialog.Trigger>
          <Dialog.Portal>
            <Dialog.Content
              aria-describedby={undefined}
              className="on-dark fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-ink px-5 pb-8 text-white outline-none data-[state=open]:animate-in data-[state=open]:fade-in"
            >
              <Dialog.Title className="sr-only">Menu</Dialog.Title>
              <div className="flex h-[4.5rem] shrink-0 items-center justify-between">
                <Logo />
                <Dialog.Close className="min-h-11 px-1 font-bold">Fechar</Dialog.Close>
              </div>
              <nav aria-label="Principal" className="my-auto grid gap-1 py-6">
                {nav.map((n) => (
                  <a
                    key={n.id}
                    href={`#${n.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      setOpen(false);
                      // espera o Dialog liberar a rolagem da página
                      window.setTimeout(() => {
                        document.getElementById(n.id)?.scrollIntoView();
                        history.replaceState(null, "", `#${n.id}`);
                      }, 60);
                    }}
                    className="py-3 text-4xl font-extrabold tracking-tight active:text-lime"
                  >
                    {n.label}
                  </a>
                ))}
              </nav>
              <ActionLink variant="lime" href={waLink(headerCta.message)}>
                {headerCta.label}
              </ActionLink>
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>
      </div>
    </header>
  );
}
