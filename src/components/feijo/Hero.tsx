import { headerCta, hero, waLink } from "@/components/portfolio/data";
import { ActionLink } from "./ActionLink";
import { SheetToSystem } from "./SheetToSystem";

export function Hero() {
  return (
    <section className="on-dark bg-primary text-white">
      <div className="wrap grid items-center gap-12 pb-16 pt-28 md:pt-36 lg:min-h-svh lg:grid-cols-[1fr_1.05fr] lg:gap-14 lg:pb-20 lg:pt-28">
        <div>
          <h1 className="text-[clamp(2.6rem,10.5vw,4.4rem)] font-extrabold leading-[1] tracking-[-0.045em] lg:text-[clamp(3.2rem,5vw,4.75rem)]">
            {hero.title}
          </h1>
          <p className="mt-6 max-w-[46ch] text-lg leading-relaxed md:text-xl md:leading-relaxed">
            {hero.description}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ActionLink variant="lime" href={`#${hero.primary.id}`}>
              {hero.primary.label}
            </ActionLink>
            <ActionLink variant="outline" href={waLink(headerCta.message)}>
              {hero.secondary}
            </ActionLink>
          </div>
        </div>
        <SheetToSystem />
      </div>
    </section>
  );
}
