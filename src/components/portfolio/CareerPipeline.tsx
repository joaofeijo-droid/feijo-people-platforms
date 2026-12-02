import { useState, type CSSProperties } from "react";

const stages = [
  { id: "operacao", label: "Operação", years: "2016–2022", title: "Atendimento, finanças e administração", text: "Accor, Gera Sul, setor público e Banrisul. Aprendi como a operação realmente funciona, e onde ela trava.", proof: "80% de sucesso em negociações de pagamento" },
  { id: "rh", label: "Recursos Humanos", years: "2023–hoje", title: "R&S em âmbito nacional, Grupo Villela", text: "De Assistente Júnior a Analista: hunting, entrevistas por competência, SLA e playbooks.", proof: "+200 processos seletivos conduzidos" },
  { id: "dados", label: "Processos e dados", years: "2024–hoje", title: "KPIs, dashboards e governança", text: "Planilhas viraram indicadores de produtividade que diretoria e gestores acompanham.", proof: "Pipeline e SLA visíveis por vaga" },
  { id: "software", label: "Plataformas", years: "2026", title: "Software feito com IA, em produção", text: "Villela Recruiter, FGF Ocorrências, Matilha RH e GEMPP Digital.", proof: "4 plataformas, top 10% global Lovable" },
] as const;

export function CareerPipeline({ photo }: { photo: string }) {
  const [i, setI] = useState(stages.length - 1);
  const s = stages[i] ?? stages[stages.length - 1]!;
  return (
    <div className="bento-card p-5 md:p-7" aria-label="Minha trajetória como um pipeline">
      <div className="flex items-center gap-4">
        <img src={photo} alt="João Feijó" width={72} height={72} className="size-[72px] rounded-full object-cover" />
        <div>
          <p className="font-serif text-xl font-extrabold leading-tight">João Feijó</p>
          <p className="text-sm text-muted-foreground">Candidato na etapa <strong className="text-foreground">{s.label}</strong></p>
        </div>
      </div>
      <div className="stage-line mt-6" style={{ "--p": `${(i / (stages.length - 1)) * 100}%` } as CSSProperties} />
      <div role="tablist" className="mt-3 grid grid-cols-4 gap-2">
        {stages.map((st, n) => (
          <button key={st.id} role="tab" aria-selected={n === i} onClick={() => setI(n)}
            className={`rounded-md border px-2 py-2 text-left text-xs transition-colors md:text-sm ${n === i ? "border-primary bg-primary text-primary-foreground" : n < i ? "border-primary/40 text-foreground" : "text-muted-foreground hover:border-primary/50"}`}>
            <span className="block font-semibold">{st.label}</span>
            <span className="block opacity-80">{st.years}</span>
          </button>
        ))}
      </div>
      <div role="tabpanel" className="mt-6 min-h-44 border-l-4 border-[var(--signal)] pl-4" key={s.id}>
        <h3 className="font-serif text-2xl font-extrabold leading-tight">{s.title}</h3>
        <p className="mt-2 text-muted-foreground">{s.text}</p>
        <p className="mt-4 inline-block rounded-md bg-secondary px-3 py-1.5 text-sm font-semibold">{s.proof}</p>
      </div>
    </div>
  );
}
