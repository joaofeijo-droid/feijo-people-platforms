import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Lock, Pencil } from "lucide-react";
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
  const [t, ref] = useTick(900);
  return (
    <div ref={ref} className="p-4">
      <div className="grid grid-cols-4 gap-2 text-xs font-semibold text-muted-foreground">{cols.map((c) => <span key={c}>{c}</span>)}</div>
      <div className="relative mt-3 h-[236px]">
        {[0, 1, 2, 3, 4].map((k) => {
          const n = t + k * 2;
          const stage = Math.min(3, Math.floor((n % 10) / 2.5));
          return (
            <div key={k} className="absolute h-10 w-[24%] rounded-md border bg-secondary px-2 py-1 text-xs transition-all duration-700 ease-out"
              style={{ left: `${stage * 25}%`, top: k * 47, borderColor: stage === 3 ? "var(--primary)" : undefined, background: stage === 3 ? "var(--primary)" : undefined, color: stage === 3 ? "white" : undefined }}>
              <p className="truncate font-semibold">{names[(Math.floor(n / 10) + k * 2) % 8]}</p>
              <p className="opacity-70">Vendedor SDR · {stage === 3 ? "contratada" : `${stage + 1}º dia útil`}</p>
            </div>
          );
        })}
      </div>
      <div className="mt-2 flex items-center gap-3 text-xs"><span className="font-semibold">SLA da vaga</span><div className="h-2 flex-1 overflow-hidden rounded-full bg-secondary"><div className="h-full rounded-full bg-primary transition-all duration-700" style={{ width: `${((t % 10) + 1) * 10}%` }} /></div></div>
    </div>
  );
}

const occ = [["Súmula entregue com atraso", "Arbitragem"], ["Falha de iluminação no estádio", "Infraestrutura"], ["Cartão não registrado", "Competições"], ["Pedido de remarcação", "Jurídico"]];
function Ocorrencias() {
  const [t, ref] = useTick(1500);
  return (
    <div ref={ref} className="space-y-2 p-4">
      {[0, 1, 2, 3].map((age) => {
        const birth = t - age; const o = occ[((birth % 4) + 4) % 4]!;
        const st = age === 0 ? ["Nova", "bg-[var(--signal)] text-black"] : age === 1 ? [`Encaminhada · ${o[1]}`, "bg-primary text-white"] : ["Resolvida", "bg-secondary text-muted-foreground"];
        return (
          <div key={birth} className="animate-in fade-in slide-in-from-top-3 flex items-center justify-between gap-3 rounded-md border p-3 text-sm duration-500">
            <div className="min-w-0"><p className="truncate font-semibold">{o[0]}</p><p className="text-xs text-muted-foreground">Jogo #{112 + birth} · responsável e histórico registrados</p></div>
            <span className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold ${st[1]}`}>{st[0]}</span>
          </div>
        );
      })}
    </div>
  );
}

const roles = [["Sócio", true], ["RH", true], ["Financeiro", false]] as const;
function Perfis() {
  const [t, ref] = useTick(2200);
  const [manual, setManual] = useState<number | null>(null);
  const r = manual ?? t % 3; const can = roles[r]![1];
  return (
    <div ref={ref} className="p-4">
      <div className="flex flex-wrap gap-2">{roles.map(([n], i) => <button key={n} onClick={() => setManual(i)} className={`rounded-full border px-3 py-1 text-xs font-semibold ${i === r ? "border-primary bg-primary text-white" : "text-muted-foreground"}`}>Entrar como {n}</button>)}</div>
      <div className="mt-4 divide-y rounded-md border text-sm">
        {[["Marina Teixeira", "CNH vence em 12 dias"], ["Lucas Prates", "Contrato em dia"], ["Renata Gomes", "ASO vence em 30 dias"]].map(([n, d]) => (
          <div key={n} className="flex items-center justify-between gap-3 p-3">
            <div><p className="font-semibold">{n}</p><p className={`text-xs ${d!.includes("vence") ? "font-semibold text-[oklch(0.55_0.17_55)]" : "text-muted-foreground"}`}>{d}</p></div>
            <span key={String(can)} className="animate-in zoom-in-50 inline-flex items-center gap-1 rounded-md bg-secondary px-2 py-1 text-xs duration-300">{can ? <><Pencil className="size-3" /> Editar</> : <><Lock className="size-3" /> Somente leitura</>}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

const ramos = [[6, "Lobinho", "7 a 10 anos"], [11, "Escoteiro", "11 a 14 anos"], [15, "Sênior", "15 a 17 anos"], [18, "Pioneiro", "18 a 21 anos"]] as const;
function Inscricao() {
  const [t, ref] = useTick(700);
  const [manual, setManual] = useState<number | null>(null);
  const age = manual ?? 7 + (t % 15);
  const ramo = [...ramos].reverse().find(([a]) => age >= a) ?? ramos[0];
  return (
    <div ref={ref} className="p-4">
      <p className="text-sm text-muted-foreground">Idade do jovem</p>
      <p className="font-serif text-7xl font-extrabold leading-none text-primary">{age}</p>
      <input aria-label="Idade" type="range" min={7} max={21} value={age} onChange={(e) => setManual(Number(e.target.value))} className="mt-4 w-full accent-[var(--primary)]" />
      <div key={ramo[1]} className="animate-in fade-in slide-in-from-bottom-2 mt-4 rounded-md bg-primary p-4 text-white duration-300">
        <p className="text-xs opacity-80">Ramo indicado automaticamente</p>
        <p className="font-serif text-3xl font-extrabold">{ramo[1]}</p>
        <p className="text-sm opacity-90">{ramo[2]} · inscrição segue pelo WhatsApp</p>
      </div>
    </div>
  );
}

const demos: Record<string, () => React.JSX.Element> = { villela: Kanban, fgf: Ocorrencias, matilha: Perfis, gempp: Inscricao };

export function PlatformShowcase() {
  const [i, setI] = useState(0);
  const p = platforms[i] ?? platforms[0]!;
  const Demo = demos[p.id] ?? Kanban;
  return (
    <div className="rounded-2xl border border-border bg-surface p-4 text-foreground md:p-8">
      <div role="tablist" className="flex flex-wrap gap-2">
        {platforms.map((x, n) => (
          <button key={x.id} role="tab" aria-selected={n === i} onClick={() => setI(n)} className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${n === i ? "bg-[var(--signal)] text-black" : "bg-white/10 text-white/80 hover:bg-white/20"}`}>{x.name}</button>
        ))}
      </div>
      <div className="mt-6 grid gap-8 md:grid-cols-[1fr_1.15fr]" key={p.id}>
        <div className="animate-in fade-in slide-in-from-left-4 duration-500">
          <p className="text-sm text-white/60">{p.client}</p>
          <h3 className="mt-1 font-serif text-4xl font-extrabold leading-none md:text-5xl">{p.tagline}</h3>
          <div className="mt-6 flex flex-wrap gap-x-8 gap-y-3">{p.metrics.map((m) => <div key={m.label}><p className="font-serif text-4xl font-extrabold text-[var(--signal)]">{m.value}</p><p className="max-w-32 text-xs text-white/70">{m.label}</p></div>)}</div>
          <p className="mt-6 text-white/80"><strong className="text-white">Antes:</strong> {p.problem}</p>
          <ul className="mt-4 space-y-1.5 text-white/90">{p.impact.map((x) => <li key={x} className="flex gap-2"><span className="text-[var(--signal)]">+</span>{x}</li>)}</ul>
          <div className="mt-6 flex flex-wrap gap-1.5">{p.stack.map((s) => <span key={s} className="rounded-md bg-white/10 px-2 py-0.5 text-xs text-white/80">{s}</span>)}</div>
          {p.url ? <a href={p.url} target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 font-semibold text-foreground">Abrir o sistema <ArrowUpRight className="size-4" /></a> : <p className="mt-6 text-sm text-white/60">Uso interno do {p.client}</p>}
        </div>
        <div className="animate-in fade-in zoom-in-95 self-start overflow-hidden rounded-xl bg-card text-card-foreground shadow-2xl duration-500">
          <div className="flex items-center gap-1.5 border-b bg-secondary px-3 py-2"><i className="size-2.5 rounded-full bg-[var(--signal)]" /><i className="size-2.5 rounded-full bg-primary/50" /><i className="size-2.5 rounded-full bg-foreground/20" /><span className="ml-3 truncate text-xs text-muted-foreground">{p.url ? p.url.replace("https://", "") : `${p.id}-recruiter · interno`}</span></div>
          <Demo />
          <p className="border-t px-4 py-2 text-[11px] text-muted-foreground">Demonstração ilustrativa da funcionalidade, com dados fictícios.</p>
        </div>
      </div>
    </div>
  );
}
