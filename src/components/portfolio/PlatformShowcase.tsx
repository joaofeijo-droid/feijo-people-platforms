import { useEffect, useRef, useState } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  Check,
  ChevronRight,
  Command,
  Layers3,
  Lock,
  Pencil,
  ShieldCheck,
  Sparkles,
  Workflow,
} from "lucide-react";
import { platforms } from "./data";

function useTick(ms: number) {
  const [t, setT] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let id = 0;
    const io = new IntersectionObserver(([e]) => {
      window.clearInterval(id);
      if (e?.isIntersecting) id = window.setInterval(() => setT((x) => x + 1), ms);
    });
    if (ref.current) io.observe(ref.current);
    return () => { io.disconnect(); window.clearInterval(id); };
  }, [ms]);
  return [t, ref] as const;
}

const cols = ["Triagem", "Entrevista", "Proposta", "Contratado"];
const names = ["Ana Souza", "Bruno Reis", "Carla Lima", "Diego Alves", "Elisa Prado", "Fábio Neto", "Gabi Moraes", "Hugo Dias"];

function Kanban() {
  const [t, ref] = useTick(1100);
  return (
    <div ref={ref} className="min-h-[300px] bg-[#0c1424] p-4 text-white sm:p-6">
      <div className="mb-5 flex items-center justify-between"><div><p className="text-[10px] uppercase tracking-[.2em] text-blue-300">Pipeline comercial</p><p className="mt-1 text-lg font-semibold">Vagas em andamento</p></div><span className="rounded-full border border-white/10 px-3 py-1 text-[10px] text-white/60">Visão geral · hoje</span></div>
      <div className="grid grid-cols-4 gap-2 text-[9px] font-semibold uppercase tracking-wider text-white/40 sm:text-[10px]">{cols.map((c) => <span key={c}>{c}</span>)}</div>
      <div className="relative mt-3 h-[205px]">
        {[0, 1, 2, 3].map((k) => {
          const n = t + k * 2;
          const stage = Math.min(3, Math.floor((n % 10) / 2.5));
          return <div key={k} className="absolute h-11 w-[24%] overflow-hidden rounded-lg border border-white/10 bg-white/[.06] px-2 py-1.5 text-[9px] transition-all duration-700 ease-out sm:text-[10px]" style={{ left: `${stage * 25}%`, top: k * 49, borderColor: stage === 3 ? "#6d95ff" : undefined, background: stage === 3 ? "#245bff" : undefined }}>
            <p className="truncate font-semibold">{names[(Math.floor(n / 10) + k * 2) % 8]}</p><p className="mt-0.5 truncate text-white/50">{stage === 3 ? "Contratada" : "Executivo SDR"}</p>
          </div>;
        })}
      </div>
      <div className="flex items-center gap-3 border-t border-white/10 pt-4 text-[10px]"><span className="text-white/50">SLA médio</span><div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10"><div className="h-full rounded-full bg-[#8fabff] transition-all duration-700" style={{ width: `${((t % 10) + 1) * 10}%` }} /></div><span className="font-mono text-blue-200">04d 08h</span></div>
    </div>
  );
}

const occ = [["Súmula entregue com atraso", "Arbitragem"], ["Falha de iluminação no estádio", "Infraestrutura"], ["Cartão não registrado", "Competições"], ["Pedido de remarcação", "Jurídico"]];
function Ocorrencias() {
  const [t, ref] = useTick(1700);
  return <div ref={ref} className="min-h-[300px] space-y-3 bg-[#101923] p-4 text-white sm:p-6">
    <div className="mb-5 flex items-center justify-between"><div><p className="text-[10px] uppercase tracking-[.2em] text-emerald-300">Centro de operações</p><p className="mt-1 text-lg font-semibold">Ocorrências recentes</p></div><span className="rounded-full bg-emerald-300/10 px-3 py-1 text-[10px] text-emerald-200">● Sistema ativo</span></div>
    { [0, 1, 2, 3].map((age) => { const birth = t - age; const o = occ[((birth % 4) + 4) % 4]!; const status = age === 0 ? "Nova" : age === 1 ? `Encaminhada · ${o[1]}` : "Resolvida"; return <div key={birth} className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[.04] p-3 text-xs"><div className="min-w-0"><p className="truncate font-medium">{o[0]}</p><p className="mt-1 text-[10px] text-white/40">Partida #{112 + birth} · histórico registrado</p></div><span className={`shrink-0 rounded-full px-2.5 py-1 text-[9px] font-semibold ${age === 0 ? "bg-amber-300/15 text-amber-200" : age === 1 ? "bg-blue-400/15 text-blue-200" : "bg-emerald-300/10 text-emerald-200"}`}>{status}</span></div>; })}
  </div>;
}

const roles = [["Sócio", true], ["RH", true], ["Financeiro", false]] as const;
function Perfis() {
  const [t, ref] = useTick(2600);
  const [manual, setManual] = useState<number | null>(null);
  const r = manual ?? t % 3; const can = roles[r]![1];
  return <div ref={ref} className="min-h-[300px] bg-[#17151f] p-4 text-white sm:p-6">
    <div className="mb-5"><p className="text-[10px] uppercase tracking-[.2em] text-fuchsia-300">People operations</p><p className="mt-1 text-lg font-semibold">Equipe & permissões</p></div>
    <div className="flex flex-wrap gap-2">{roles.map(([n], i) => <button key={n} onClick={() => setManual(i)} className={`rounded-full border px-3 py-1.5 text-[10px] font-medium transition-colors ${i === r ? "border-fuchsia-300 bg-fuchsia-300 text-[#17151f]" : "border-white/15 text-white/55 hover:border-white/40"}`}>Acesso {n}</button>)}</div>
    <div className="mt-4 divide-y divide-white/10 rounded-xl border border-white/10">
      {[["Marina Teixeira", "CNH vence em 12 dias"], ["Lucas Prates", "Contrato em dia"], ["Renata Gomes", "ASO vence em 30 dias"]].map(([n, d]) => <div key={n} className="flex items-center justify-between gap-3 p-3"><div><p className="text-xs font-medium">{n}</p><p className="mt-1 text-[10px] text-white/40">{d}</p></div><span key={String(can)} className="inline-flex items-center gap-1 rounded-md bg-white/10 px-2 py-1 text-[9px] text-white/70">{can ? <><Pencil className="size-3" /> Editar</> : <><Lock className="size-3" /> Leitura</>}</span></div>)}
    </div>
  </div>;
}

const ramos = [[6, "Lobinho", "7 a 10 anos"], [11, "Escoteiro", "11 a 14 anos"], [15, "Sênior", "15 a 17 anos"], [18, "Pioneiro", "18 a 21 anos"]] as const;
function Inscricao() {
  const [t, ref] = useTick(900);
  const [manual, setManual] = useState<number | null>(null);
  const age = manual ?? 7 + (t % 15);
  const ramo = [...ramos].reverse().find(([a]) => age >= a) ?? ramos[0];
  return <div ref={ref} className="min-h-[300px] bg-[#092b3b] p-4 text-white sm:p-6">
    <div className="mb-5"><p className="text-[10px] uppercase tracking-[.2em] text-cyan-200">Experiência digital náutica</p><p className="mt-1 text-lg font-semibold">Encontre seu ramo</p></div>
    <div className="flex items-end justify-between"><div><p className="text-[10px] text-white/50">Idade do jovem</p><p className="font-serif text-7xl font-bold leading-none">{age}<span className="ml-2 text-base font-normal text-white/50">anos</span></p></div><span className="text-3xl text-cyan-200">✳</span></div>
    <input aria-label="Idade" type="range" min={7} max={21} value={age} onChange={(e) => setManual(Number(e.target.value))} className="mt-5 w-full accent-cyan-200" />
    <div key={ramo[1]} className="mt-5 rounded-xl border border-cyan-200/20 bg-cyan-100/10 p-4"><p className="text-[10px] text-cyan-100/60">Ramo indicado automaticamente</p><p className="mt-1 font-serif text-3xl font-bold">{ramo[1]}</p><p className="mt-1 text-xs text-white/60">{ramo[2]} · inscrição pelo WhatsApp</p></div>
  </div>;
}

const demos: Record<string, () => React.JSX.Element> = { villela: Kanban, fgf: Ocorrencias, matilha: Perfis, gempp: Inscricao };
const art: Record<string, string> = {
  villela: "from-blue-600 via-blue-800 to-slate-950",
  fgf: "from-emerald-700 via-teal-950 to-slate-950",
  matilha: "from-fuchsia-700 via-purple-950 to-slate-950",
  gempp: "from-cyan-700 via-sky-950 to-slate-950",
};
const indexLabel = ["01", "02", "03", "04"];

function ProjectArtwork({ id }: { id: string }) {
  return <div className={`relative flex h-44 items-center justify-center overflow-hidden bg-gradient-to-br ${art[id] ?? art.villela}`}>
    <div className="absolute inset-0 opacity-25" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,.2) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.2) 1px,transparent 1px)", backgroundSize: "28px 28px" }} />
    <div className="absolute -right-8 -top-16 size-48 rounded-full border border-white/20" /><div className="absolute -right-2 -top-10 size-36 rounded-full border border-white/20" />
    <div className="relative w-[76%] -rotate-2 rounded-xl border border-white/25 bg-slate-950/70 p-3 shadow-2xl backdrop-blur-sm transition-transform duration-500 group-hover:rotate-0 group-hover:scale-[1.04]">
      <div className="mb-3 flex gap-1"><i className="size-1.5 rounded-full bg-white/50"/><i className="size-1.5 rounded-full bg-white/30"/><i className="size-1.5 rounded-full bg-white/20"/></div>
      <div className="grid grid-cols-4 gap-1.5"><div className="col-span-1 h-16 rounded bg-white/10"/><div className="col-span-3 space-y-1.5"><div className="h-3 w-2/3 rounded-sm bg-white/35"/><div className="h-2 w-full rounded-sm bg-white/15"/><div className="h-2 w-4/5 rounded-sm bg-white/15"/><div className="mt-2 grid grid-cols-3 gap-1"><i className="h-7 rounded bg-white/15"/><i className="h-7 rounded bg-white/20"/><i className="h-7 rounded bg-white/10"/></div></div></div>
    </div>
    <span className="absolute bottom-3 left-4 font-mono text-[9px] tracking-[.2em] text-white/60">INTERFACE / 0{id === "villela" ? "1" : id === "fgf" ? "2" : id === "matilha" ? "3" : "4"}</span>
  </div>;
}

export function PlatformShowcase() {
  const [i, setI] = useState(0);
  const p = platforms[i] ?? platforms[0]!;
  const Demo = demos[p.id] ?? Kanban;
  return <div className="space-y-8">
    <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-5">
      <div><p className="font-mono text-[10px] uppercase tracking-[.22em] text-primary-soft">Selected work · 2024—2026</p><p className="mt-2 max-w-xl text-sm text-muted-foreground">Produtos digitais concebidos a partir de problemas reais de operação.</p></div>
      <span className="font-mono text-xs text-muted-foreground">04 CASES / PORTFOLIO</span>
    </div>

    <div className="grid gap-3 sm:grid-cols-2">
      {platforms.map((x, n) => <button key={x.id} type="button" onClick={() => setI(n)} aria-pressed={n === i} className={`group overflow-hidden border text-left transition-all duration-300 ${n === i ? "border-primary ring-1 ring-primary/50" : "border-border hover:border-primary/50"}`}>
        <ProjectArtwork id={x.id} />
        <div className="bg-[#0d1320] p-5 text-white">
          <div className="flex items-center justify-between"><span className="font-mono text-[10px] tracking-[.18em] text-white/45">CASE {indexLabel[n]}</span><ArrowUpRight className={`size-4 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 ${n === i ? "text-blue-300" : "text-white/40"}`} /></div>
          <h3 className="mt-3 text-xl font-semibold tracking-tight">{x.name}</h3>
          <p className="mt-1 line-clamp-2 min-h-10 text-xs leading-relaxed text-white/55">{x.tagline}</p>
          <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3"><span className="text-[10px] text-white/40">{x.client}</span><span className={`text-[10px] font-semibold ${n === i ? "text-blue-300" : "text-white/50"}`}>{n === i ? "EM DESTAQUE" : "VER PROJETO"}</span></div>
        </div>
      </button>)}
    </div>

    <article key={p.id} className="overflow-hidden border border-border bg-[#0b111d] text-white">
      <div className="grid lg:grid-cols-[.88fr_1.12fr]">
        <div className="flex flex-col justify-between p-6 sm:p-9 lg:p-10">
          <div>
            <div className="flex items-center gap-3"><span className="font-mono text-xs text-blue-300">CASE STUDY / {indexLabel[i]}</span><span className="h-px flex-1 bg-white/10"/></div>
            <p className="mt-7 text-xs uppercase tracking-[.18em] text-white/45">{p.client}</p>
            <h3 className="mt-3 max-w-lg font-serif text-4xl font-bold leading-[1.02] tracking-tight sm:text-5xl">{p.name}<span className="text-blue-400">.</span></h3>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-white/65">{p.tagline}</p>
            <div className="mt-7 flex flex-wrap gap-2">{p.stack.map((s) => <span key={s} className="border border-white/15 px-2.5 py-1 text-[10px] text-white/65">{s}</span>)}</div>
          </div>
          <div className="mt-9 flex flex-wrap gap-3">
            {p.url ? <a href={p.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 bg-white px-5 py-3 text-xs font-bold text-slate-950 transition-colors hover:bg-blue-200">VISITAR PROJETO <ArrowUpRight className="size-4"/></a> : <span className="inline-flex items-center gap-2 border border-white/15 px-4 py-3 text-xs text-white/55"><Lock className="size-3.5"/> PLATAFORMA DE USO INTERNO</span>}
            <a href="#contato" className="inline-flex items-center gap-2 border border-white/20 px-5 py-3 text-xs font-semibold text-white/75 transition-colors hover:border-blue-300 hover:text-white">CONVERSAR <ArrowDownRight className="size-4"/></a>
          </div>
        </div>
        <div className="flex flex-col justify-center border-t border-white/10 bg-[#080d17] p-3 sm:p-5 lg:border-l lg:border-t-0">
          <div className="overflow-hidden border border-white/10 shadow-2xl">
            <div className="flex h-9 items-center gap-2 border-b border-white/10 bg-[#111a2a] px-3"><div className="flex gap-1.5"><i className="size-2 rounded-full bg-red-400/70"/><i className="size-2 rounded-full bg-amber-300/70"/><i className="size-2 rounded-full bg-emerald-300/70"/></div><div className="mx-auto max-w-[65%] truncate rounded bg-black/20 px-4 py-1 text-[9px] text-white/40">{p.url ? p.url.replace("https://", "") : "ambiente interno · demonstração"}</div></div>
            <Demo />
          </div>
          <p className="mt-3 text-center text-[9px] tracking-wide text-white/35">PROTÓTIPO INTERATIVO · DADOS FICTÍCIOS PARA DEMONSTRAÇÃO</p>
        </div>
      </div>

      <div className="grid border-t border-white/10 sm:grid-cols-3">
        <div className="border-b border-white/10 p-6 sm:border-b-0 sm:border-r sm:p-7"><p className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[.16em] text-blue-300"><Command className="size-3.5"/> O desafio</p><p className="mt-3 text-sm leading-relaxed text-white/65">{p.problem}</p></div>
        <div className="border-b border-white/10 p-6 sm:border-b-0 sm:border-r sm:p-7"><p className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[.16em] text-blue-300"><Workflow className="size-3.5"/> A solução</p><p className="mt-3 text-sm leading-relaxed text-white/65">{p.solution}</p></div>
        <div className="p-6 sm:p-7"><p className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[.16em] text-blue-300"><ShieldCheck className="size-3.5"/> O impacto</p><ul className="mt-3 space-y-2">{p.impact.map((x) => <li key={x} className="flex gap-2 text-sm leading-relaxed text-white/65"><Check className="mt-0.5 size-3.5 shrink-0 text-blue-300"/>{x}</li>)}</ul></div>
      </div>
      <div className="grid grid-cols-2 border-t border-white/10 md:grid-cols-4">
        {p.metrics.map((m) => <div key={m.label} className="border-b border-r border-white/10 p-5 last:border-r-0 md:border-b-0 md:p-7"><p className="font-serif text-3xl font-bold tracking-tight text-blue-300 sm:text-4xl">{m.value}</p><p className="mt-1 max-w-[18ch] text-[10px] leading-relaxed text-white/45">{m.label}</p></div>)}
      </div>
    </article>
    <div className="flex flex-wrap items-center justify-between gap-3">
      <p className="flex items-center gap-2 text-xs text-muted-foreground"><Layers3 className="size-4 text-primary"/> Quatro produtos. Uma mesma lógica: tecnologia a serviço da operação.</p>
      <p className="flex items-center gap-2 font-mono text-[10px] tracking-wider text-muted-foreground"><Sparkles className="size-3.5 text-primary"/> BUILT WITH PURPOSE <ChevronRight className="size-3.5"/></p>
    </div>
  </div>;
}
