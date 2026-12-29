import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import photo from "@/assets/joao-feijo.jpg.asset.json";
import { ActionLink } from "@/components/feijo/ActionLink";
import { StudioLogo } from "@/components/feijo/StudioLogo";
import { PunchCard } from "@/components/feijo/PunchCard";
import { Hero } from "@/components/feijo/Hero";
import { SiteHeader } from "@/components/feijo/SiteHeader";
import { ContactForm } from "@/components/portfolio/ContactForm";
import { PrintResume } from "@/components/portfolio/PrintResume";
import { Projects } from "@/components/portfolio/Projects";
import {
  about,
  certifications,
  contact,
  contactSection,
  credentials,
  education,
  footer,
  method,
  methodTitle,
  person,
  seo,
  studio,
  timeline,
  trajectoryTitle,
  waLink,
} from "@/components/portfolio/data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: seo.title },
      { name: "description", content: seo.description },
      { property: "og:title", content: seo.title },
      { property: "og:description", content: seo.description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

/** Foto pequena, no tamanho em que o arquivo atual ainda fica nítido. Some se não carregar. */
function Portrait() {
  const [ok, setOk] = useState(true);
  if (!ok) return null;
  return (
    <img
      src={photo.url}
      alt={person.name}
      width={144}
      height={144}
      onError={() => setOk(false)}
      ref={(el) => {
        if (el?.complete && el.naturalWidth === 0) setOk(false);
      }}
      className="mb-8 size-36 -rotate-3 rounded-lg object-cover"
    />
  );
}

function Index() {
  return (
    <>
      <PrintResume />
      <div className="screen-only overflow-x-clip">
        <a href="#topo" className="skip-link">
          Pular para o conteúdo
        </a>
        <SiteHeader />

        <main id="topo">
          <Hero />
          <Projects />

          <section id="sobre" className="on-dark bg-ink py-20 text-white md:py-32">
            <div className="wrap grid gap-14 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
              <div>
                <Portrait />
                <h2 className="h-section">{about.title}</h2>
                {about.paragraphs.map((p) => (
                  <p key={p} className="mt-6 max-w-[58ch] text-lg leading-relaxed text-white/85">
                    {p}
                  </p>
                ))}
                <p className="mt-8 max-w-[34ch] text-xl font-bold leading-snug text-lime">
                  {about.recognition}
                </p>
              </div>
              <div>
                <h3 className="text-2xl font-extrabold tracking-tight">{about.principlesTitle}</h3>
                <ul className="mt-4 divide-y divide-white/20">
                  {about.principles.map((p) => (
                    <li key={p.title} className="py-6">
                      <h4 className="text-lg font-bold">{p.title}</h4>
                      <p className="mt-1.5 leading-relaxed text-white/80">{p.text}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          <section id="metodo" className="wrap py-20 md:py-32">
            <h2 className="h-section max-w-[14ch]">{methodTitle}</h2>
            <ol className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
              {method.map((m, i) => (
                <li key={m.title} className="border-t-4 border-primary pt-5 lg:pr-8">
                  <h3 className="text-2xl font-extrabold tracking-tight">
                    {i + 1}. {m.title}
                  </h3>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{m.text}</p>
                  <p className="mt-4 font-semibold">
                    Você recebe: {m.out.charAt(0).toLowerCase() + m.out.slice(1)}
                  </p>
                </li>
              ))}
            </ol>
          </section>

          <section id="trajetoria" className="border-t py-20 md:py-32">
            <div className="wrap">
              <h2 className="h-section max-w-[18ch]">{trajectoryTitle}</h2>
              <div className="mt-14 grid gap-16 lg:grid-cols-[1.7fr_1fr] lg:gap-20">
                <ol className="divide-y">
                  {timeline.map((t) => (
                    <li
                      key={t.org}
                      className="grid gap-1 py-7 first:pt-0 sm:grid-cols-[9rem_1fr] sm:gap-6"
                    >
                      <p className="font-semibold tabular-nums text-primary">{t.period}</p>
                      <div>
                        <h3 className="text-xl font-extrabold tracking-tight">{t.org}</h3>
                        <p className="font-semibold">{t.role}</p>
                        <p className="mt-2 leading-relaxed text-muted-foreground">{t.text}</p>
                      </div>
                    </li>
                  ))}
                </ol>
                <div>
                  <h3 className="text-2xl font-extrabold tracking-tight">
                    {credentials.education}
                  </h3>
                  <ul className="mt-5 grid gap-5">
                    {education.map((e) => (
                      <li key={e.title}>
                        <p className="font-bold leading-snug">{e.title}</p>
                        <p className="mt-0.5 text-muted-foreground">{e.org}</p>
                      </li>
                    ))}
                  </ul>
                  <h3 className="mt-12 text-2xl font-extrabold tracking-tight">
                    {credentials.certifications}
                  </h3>
                  <ul className="mt-5 grid gap-2">
                    {certifications.map((c) => (
                      <li key={c}>{c}</li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="mt-10 min-h-12 rounded-md bg-ink px-6 font-bold text-white transition-colors hover:bg-primary"
                  >
                    {credentials.print}
                  </button>
                </div>
              </div>
            </div>
          </section>

          <section id="estudio" className="bg-lime py-20 text-ink md:py-32">
            <div className="wrap grid gap-14 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
              <div>
                <StudioLogo label={studio.name} className="h-14 w-auto sm:h-16" />
                <h2 className="h-section mt-6">{studio.title}</h2>
                <p className="mt-6 max-w-[46ch] text-lg font-medium leading-relaxed">
                  {studio.text}
                </p>
                <p className="mt-4 max-w-[52ch] leading-relaxed">{studio.story}</p>
                <ActionLink variant="ink" href="#contato" className="mt-8">
                  {studio.cta}
                </ActionLink>
              </div>
              <div>
                <PunchCard />
                <ul className="mt-8 divide-y divide-ink/25">
                  {studio.services.map((s) => (
                    <li key={s.title} className="py-6">
                      <h3 className="text-2xl font-extrabold tracking-tight">{s.title}</h3>
                      <p className="mt-1.5 max-w-[52ch] leading-relaxed">{s.text}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          <section id="contato" className="on-dark bg-primary py-20 text-white md:py-32">
            <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
              <div>
                <h2 className="h-section">{contactSection.title}</h2>
                <p className="mt-6 max-w-[44ch] text-lg leading-relaxed">{contactSection.text}</p>
                <ActionLink
                  variant="lime"
                  href={waLink(contactSection.meeting.message)}
                  className="mt-8"
                >
                  {contactSection.meeting.label}
                </ActionLink>
                <ul className="mt-10 grid gap-1 text-lg font-semibold">
                  {[
                    [contact.whatsappLabel, waLink(contactSection.meeting.message)],
                    [contact.email, `mailto:${contact.email}`],
                    [`LinkedIn: ${contact.linkedinLabel}`, contact.linkedin],
                  ].map(([label, href]) => (
                    <li key={label}>
                      <a
                        href={href}
                        className="inline-flex min-h-11 items-center break-all underline decoration-2 underline-offset-4 hover:text-lime"
                      >
                        {label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <div style={{ "--focus": "var(--cobalt)" } as React.CSSProperties}>
                <ContactForm />
              </div>
            </div>
          </section>
        </main>

        <footer className="on-dark bg-ink text-white">
          <div className="wrap flex flex-wrap items-center justify-between gap-x-8 gap-y-3 py-8">
            <span className="ribbon text-xl font-extrabold">{studio.name}</span>
            <p>
              {person.name}, {person.place}
            </p>
            <p className="text-white/80">{footer.built}</p>
          </div>
        </footer>
      </div>
    </>
  );
}
