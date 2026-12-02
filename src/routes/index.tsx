import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowUpRight, Calendar, Linkedin, Mail, MapPin, MessageCircle, Sparkles } from "lucide-react";
import photo from "@/assets/joao-feijo.jpg.asset.json";
import { ContactForm } from "@/components/portfolio/ContactForm";
import { certifications, contact, education, method, platforms, services, timeline, waLink, type Platform } from "@/components/portfolio/data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "João Feijó — Product Builder & Fundador de Estúdio" },
      { name: "description", content: "RH, processos e governança unidos à construção de plataformas sob medida com IA. Porto Alegre, RS." },
      { property: "og:title", content: "João Feijó — Product Builder & Fundador de Estúdio" },
      { property: "og:description", content: "Plataformas internas, automações com IA e visão de negócio de quem viveu a operação." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const nav = [
  ["01", "Sobre", "#sobre"],
  ["02", "Plataformas", "#plataformas"],
  ["03", "Método", "#metodo"],
  ["04", "Trajetória", "#trajetoria"],
  ["05", "Estúdio", "#estudio"],
  ["06", "Contato", "#contato"],
] as const;

function SectionHead({ n, kicker, title }: { n: string; kicker: string; title: string }) {
  return (
    <div className="mb-12 grid gap-4 border-t border-border pt-6 md:grid-cols-[160px_1fr]">
      <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground"><span className="text-primary">{n}</span> — {kicker}</p>
      <h2 className="max-w-3xl font-serif text-4xl leading-[1.05] md:text-6xl">{title}</h2>
    </div>
  );
}

function Index() {
  return (
    <div className="relative overflow-x-clip">
      <header className="sticky top-0 z-40 border-b border-border bg-background/70 backdrop-blur-xl">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-5">
          <a href="#topo" className="font-mono text-sm tracking-tight">joão<span className="text-primary">.</span>feijó</a>
          <nav className="hidden gap-6 md:flex">
            {nav.map(([n, l, h]) => (
              <a key={h} href={h} className="text-sm text-muted-foreground transition-colors hover:text-foreground"><span className="mr-1 font-mono text-[10px] text-primary">{n}</span>{l}</a>
            ))}
          </nav>
          <a href="#contato" className="rounded-full bg-primary px-4 py-1.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90">Vamos conversar</a>
        </div>
      </header>

      <main id="topo">
        {/* Hero */}
        <section className="relative">
          <div className="grid-lines pointer-events-none absolute inset-0" />
          <div className="pointer-events-none absolute inset-0" style={{ background: "var(--glow)" }} />
          <div className="relative mx-auto grid max-w-7xl gap-12 px-5 pb-24 pt-20 md:grid-cols-[1.4fr_1fr] md:pt-28">
            <div className="animate-rise">
              <div className="flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-xs text-primary"><Sparkles className="size-3.5" /> Top 10% global Lovable</span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1 text-xs text-muted-foreground"><MapPin className="size-3.5" /> Porto Alegre — RS</span>
              </div>
              <h1 className="mt-8 font-serif text-6xl leading-[0.95] tracking-tight md:text-8xl">
                João Feijó<span className="text-primary">.</span><br />
                <em className="text-muted-foreground">Product Builder</em> & Fundador de Estúdio.
              </h1>
              <p className="mt-8 max-w-xl text-lg text-muted-foreground">
                Construo plataformas e automações com IA a partir de quem entende a operação por dentro: anos de RH, processos e governança transformados em software que as equipes realmente usam.
              </p>
              <div className="mt-10 flex flex-wrap gap-3">
                <a href="#plataformas" className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-medium text-primary-foreground transition-transform hover:-translate-y-0.5">Ver plataformas <ArrowUpRight className="size-4" /></a>
                <a href={waLink("Olá João, quero agendar uma conversa sobre um projeto.")} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 transition-colors hover:border-primary/50"><Calendar className="size-4" /> Agendar reunião</a>
              </div>
            </div>
            <div className="animate-rise relative [animation-delay:150ms]">
              <div className="bento-card overflow-hidden p-3">
                <img src={photo.url} alt="João Feijó" width={600} height={600} fetchPriority="high" className="aspect-square w-full rounded-xl object-cover" />
                <div className="grid grid-cols-3 gap-3 p-3 pt-5 font-mono">
                  {[["+200", "processos R&S"], ["4", "plataformas"], ["10+", "anos de operação"]].map(([v, l]) => (
                    <div key={l}><p className="text-2xl text-foreground">{v}</p><p className="text-[11px] uppercase tracking-wider text-muted-foreground">{l}</p></div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-7xl space-y-32 px-5 pb-32">
          {/* 01 */}
          <section id="sobre" className="scroll-mt-20">
            <SectionHead n="01" kicker="Sobre mim & visão híbrida" title="Pessoas, processos e código no mesmo raciocínio." />
            <div className="grid gap-4 md:grid-cols-3">
              <div className="bento-card p-8 md:col-span-2">
                <p className="text-xl leading-relaxed text-muted-foreground">
                  Minha carreira começou na operação: atendimento, administração, finanças e, há mais de três anos, Recursos Humanos em âmbito nacional. Conduzi <span className="text-foreground">+200 processos seletivos</span>, estruturei playbooks, KPIs e dashboards.
                </p>
                <p className="mt-6 text-xl leading-relaxed text-muted-foreground">
                  Foi aí que percebi: os problemas que eu resolvia com planilhas e processos podiam virar <span className="text-foreground">sistemas completos</span>. Hoje desenho e construo essas plataformas com IA, do diagnóstico à governança.
                </p>
              </div>
              <div className="grid gap-4">
                {[["Gestão humana", "R&S, hunting, entrevistas por competência, People Analytics."], ["Processos & governança", "Fluxos, SLA, auditoria, permissões e melhoria contínua."], ["Engenharia com IA", "Plataformas full-stack, bancos de dados e automações."]].map(([t, d]) => (
                  <div key={t} className="bento-card p-6"><p className="font-medium">{t}</p><p className="mt-1 text-sm text-muted-foreground">{d}</p></div>
                ))}
              </div>
            </div>
          </section>

          {/* 02 */}
          <section id="plataformas" className="scroll-mt-20">
            <SectionHead n="02" kicker="Plataformas & sistemas em produção" title="Quatro organizações, quatro problemas reais resolvidos." />
            <div className="grid gap-4 md:grid-cols-6">
              {platforms.map((p) => <PlatformCard key={p.id} p={p} />)}
            </div>
          </section>

          {/* 03 */}
          <section id="metodo" className="scroll-mt-20">
            <SectionHead n="03" kicker="Como eu construo" title="Um método que começa na dor e termina na adoção." />
            <ol className="grid gap-4 md:grid-cols-4">
              {method.map((m) => (
                <li key={m.n} className="bento-card flex flex-col p-6">
                  <span className="font-mono text-5xl text-primary/80">{m.n}</span>
                  <h3 className="mt-6 text-lg font-semibold">{m.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{m.text}</p>
                  <p className="mt-6 border-t border-border pt-4 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">Entrega → <span className="text-foreground">{m.out}</span></p>
                </li>
              ))}
            </ol>
          </section>

          {/* 04 */}
          <section id="trajetoria" className="scroll-mt-20">
            <SectionHead n="04" kicker="Trajetória & credenciais" title="Dez anos de operação antes da primeira linha de código." />
            <div className="grid gap-12 md:grid-cols-[1.5fr_1fr]">
              <ol className="relative border-l border-border">
                {timeline.map((t) => (
                  <li key={t.org + t.period} className="group relative pb-10 pl-8 last:pb-0">
                    <span className="absolute -left-[5px] top-1.5 size-2.5 rounded-full border border-primary bg-background transition-colors group-hover:bg-primary" />
                    <p className="font-mono text-xs text-primary">{t.period}</p>
                    <h3 className="mt-1 text-xl font-semibold">{t.org}</h3>
                    <p className="text-sm text-muted-foreground">{t.role}</p>
                    <p className="mt-3 max-w-xl text-muted-foreground">{t.text}</p>
                  </li>
                ))}
              </ol>
              <div className="space-y-4">
                <div className="bento-card p-6">
                  <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Formação</p>
                  <ul className="mt-4 space-y-4">{education.map((e) => <li key={e.title}><p className="font-medium">{e.title}</p><p className="text-sm text-muted-foreground">{e.org}</p></li>)}</ul>
                </div>
                <div className="bento-card p-6">
                  <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Certificações</p>
                  <div className="mt-4 flex flex-wrap gap-2">{certifications.map((c) => <span key={c} className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground">{c}</span>)}</div>
                </div>
                <div className="bento-card border-primary/30 p-6">
                  <Sparkles className="size-5 text-primary" />
                  <p className="mt-3 font-medium">Top 10% global de usuários Lovable</p>
                  <p className="text-sm text-muted-foreground">Reconhecimento pela construção de plataformas completas com IA.</p>
                </div>
              </div>
            </div>
          </section>

          {/* 05 */}
          <section id="estudio" className="scroll-mt-20">
            <SectionHead n="05" kicker="O estúdio de desenvolvimento" title="Software sob medida para a operação da sua empresa." />
            <div className="grid gap-4 md:grid-cols-4">
              <div className="bento-card flex flex-col justify-between p-8 md:col-span-2 md:row-span-2">
                <div>
                  <p className="font-mono text-xs uppercase tracking-widest text-primary">Estúdio · nome provisório</p>
                  <p className="mt-6 font-serif text-4xl leading-tight">Do processo manual à plataforma em produção, com quem já esteve do outro lado da mesa.</p>
                </div>
                <a href="#contato" className="mt-10 inline-flex items-center gap-2 self-start rounded-full bg-primary px-6 py-3 font-medium text-primary-foreground">Iniciar um projeto <ArrowUpRight className="size-4" /></a>
              </div>
              {services.map((s) => (
                <div key={s.title} className="bento-card p-6"><h3 className="font-semibold">{s.title}</h3><p className="mt-2 text-sm text-muted-foreground">{s.text}</p></div>
              ))}
            </div>
          </section>

          {/* 06 */}
          <section id="contato" className="scroll-mt-20">
            <SectionHead n="06" kicker="Contato & agendamento" title="Qual processo da sua empresa merece virar sistema?" />
            <div className="grid gap-4 md:grid-cols-[1.5fr_1fr]">
              <ContactForm />
              <div className="grid gap-4">
                <a href={waLink("Olá João, gostaria de agendar uma reunião de 30 minutos.")} target="_blank" rel="noreferrer" className="bento-card group p-6">
                  <Calendar className="size-5 text-primary" />
                  <p className="mt-4 text-lg font-semibold">Agendar reunião de 30 min</p>
                  <p className="text-sm text-muted-foreground">Combine o melhor horário direto comigo.</p>
                </a>
                {[
                  { icon: Linkedin, label: "LinkedIn", value: "in/joaofeijoo", href: contact.linkedin },
                  { icon: Mail, label: "E-mail", value: contact.email, href: `mailto:${contact.email}` },
                  { icon: MessageCircle, label: "WhatsApp", value: contact.whatsappLabel, href: waLink("Olá João!") },
                ].map(({ icon: Icon, label, value, href }) => (
                  <a key={label} href={href} target="_blank" rel="noreferrer" className="bento-card grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 p-5">
                    <Icon className="size-5 text-muted-foreground" />
                    <div className="min-w-0"><p className="text-xs text-muted-foreground">{label}</p><p className="truncate">{value}</p></div>
                    <ArrowUpRight className="size-4 text-muted-foreground" />
                  </a>
                ))}
              </div>
            </div>
          </section>
        </div>
      </main>

      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-wrap justify-between gap-4 px-5 py-8 font-mono text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} João Feijó · Porto Alegre, RS</p>
          <p>Construído com IA e Lovable</p>
        </div>
      </footer>
    </div>
  );
}

function PlatformCard({ p }: { p: Platform }) {
  const [open, setOpen] = useState(false);
  return (
    <article className={`bento-card flex flex-col p-6 md:p-8 ${p.span}`}>
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="font-mono text-xs text-primary">{p.index} · {p.client}</p>
          <h3 className="mt-2 text-2xl font-semibold md:text-3xl">{p.name}</h3>
          <p className="mt-2 text-muted-foreground">{p.tagline}</p>
        </div>
        {p.url ? (
          <a href={p.url} target="_blank" rel="noreferrer" aria-label={`Abrir ${p.name}`} className="shrink-0 rounded-full border border-border p-2 transition-colors hover:border-primary hover:text-primary"><ArrowUpRight className="size-4" /></a>
        ) : (
          <span className="shrink-0 rounded-full border border-border px-3 py-1 font-mono text-[10px] uppercase text-muted-foreground">Uso interno</span>
        )}
      </div>
      <div className="mt-6 flex flex-wrap gap-6 border-y border-border py-5">
        {p.metrics.map((m) => (
          <div key={m.label}><p className="font-mono text-3xl">{m.value}</p><p className="text-xs text-muted-foreground">{m.label}</p></div>
        ))}
      </div>
      <div className="mt-5 grid flex-1 content-start gap-5 text-sm">
        <div><p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">Problema</p><p className="mt-1">{p.problem}</p></div>
        {open && (
          <>
            <div><p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">Solução</p><p className="mt-1">{p.solution}</p></div>
            <div><p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">Impacto</p>
              <ul className="mt-1 space-y-1">{p.impact.map((i) => <li key={i} className="flex gap-2"><span className="text-primary">→</span>{i}</li>)}</ul>
            </div>
          </>
        )}
      </div>
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">{p.stack.map((s) => <span key={s} className="rounded-md bg-secondary px-2 py-0.5 font-mono text-[11px] text-muted-foreground">{s}</span>)}</div>
        <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} className="text-sm text-primary hover:underline">{open ? "Menos detalhes" : "Solução & impacto"}</button>
      </div>
    </article>
  );
}
