import { useState } from "react";
import { Bell, Lock, Pencil } from "lucide-react";
import { demos, type DemoId } from "./data";

function Frame({
  title,
  hint,
  children,
}: {
  title: string;
  hint: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-full min-h-[25rem] flex-col p-5 sm:p-8">
      <h4 className="text-xl font-extrabold tracking-tight sm:text-2xl">{title}</h4>
      <div className="my-6 flex flex-1 flex-col justify-center">{children}</div>
      <p className="text-sm font-medium">{hint}</p>
    </div>
  );
}

function Pipeline() {
  const d = demos.villela;
  const initial = d.people.map((p) => p.stage);
  const last = d.stages.length - 1;
  const [stages, setStages] = useState(initial);
  const move = (i: number) =>
    setStages((s) => s.map((v, n) => (n === i ? Math.min(last, v + 1) : v)));
  return (
    <Frame title={d.title} hint={d.hint}>
      <div aria-hidden className="grid grid-cols-4 text-[11px] font-semibold sm:text-sm">
        {d.stages.map((s) => (
          <span key={s}>{s}</span>
        ))}
      </div>
      <ul className="mt-3 grid gap-2">
        {d.people.map((p, i) => {
          const stage = stages[i] ?? 0;
          const done = stage === last;
          return (
            <li key={p.name} className="rounded-md bg-white/15">
              <button
                type="button"
                onClick={() => move(i)}
                aria-disabled={done}
                aria-label={`${p.name}: ${d.stages[stage]}${done ? "" : ". Avançar etapa"}`}
                style={{ transform: `translateX(${stage * 100}%)` }}
                className={`h-14 w-1/4 rounded-md px-1.5 text-left text-xs font-bold leading-tight text-ink transition-[transform,background-color] duration-500 sm:px-3 sm:text-sm ${done ? "cursor-default bg-lime" : "bg-white hover:bg-paper"}`}
              >
                {p.name}
              </button>
            </li>
          );
        })}
      </ul>
      <button
        type="button"
        onClick={() => setStages(initial)}
        className="mt-3 min-h-11 self-start font-semibold underline underline-offset-4"
      >
        {d.reset}
      </button>
    </Frame>
  );
}

function Cases() {
  const d = demos.fgf;
  const [steps, setSteps] = useState(d.cases.map((c) => c.step));
  return (
    <Frame title={d.title} hint={d.hint}>
      <ul className="divide-y divide-white/20 border-y border-white/20" aria-live="polite">
        {d.cases.map((c, i) => {
          const n = steps[i] ?? 0;
          const step = d.steps[n]!;
          return (
            <li
              key={c.title}
              className="flex min-h-20 flex-wrap items-center justify-between gap-x-4 gap-y-2 py-3"
            >
              <div>
                <p className="font-bold">{c.title}</p>
                <p className={`text-sm ${n === 2 ? "text-lime" : "text-white/80"}`}>
                  {step.status}
                  {n > 0 && `, ${c.area.toLowerCase()}`}
                </p>
              </div>
              {step.action && (
                <button
                  type="button"
                  aria-label={`${step.action}: ${c.title}`}
                  onClick={() => setSteps((s) => s.map((v, k) => (k === i ? v + 1 : v)))}
                  className="min-h-11 rounded-md bg-white px-4 text-sm font-bold text-ink transition-colors hover:bg-lime"
                >
                  {step.action}
                </button>
              )}
            </li>
          );
        })}
      </ul>
    </Frame>
  );
}

function Roles() {
  const d = demos.matilha;
  const [r, setR] = useState(0);
  const can = d.roles[r]?.canEdit;
  return (
    <Frame title={d.title} hint={d.hint}>
      <div role="group" aria-label="Perfil de acesso" className="flex rounded-md bg-ink p-1">
        {d.roles.map((x, i) => (
          <button
            key={x.name}
            type="button"
            aria-pressed={i === r}
            onClick={() => setR(i)}
            className={`min-h-11 flex-1 rounded-sm text-sm font-bold transition-colors ${i === r ? "bg-white text-ink" : "text-white hover:text-lime"}`}
          >
            {x.name}
          </button>
        ))}
      </div>
      <ul className="mt-3 divide-y divide-border rounded-md bg-white px-4" aria-live="polite">
        {d.people.map((p) => (
          <li
            key={p.name}
            className="flex min-h-[4.25rem] items-center justify-between gap-3 py-2.5"
          >
            <div>
              <p className="font-bold">{p.name}</p>
              <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
                {p.alert && <Bell aria-hidden className="size-3.5 text-destructive" />}
                {p.info}
              </p>
            </div>
            <span
              className={`inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold ${can ? "text-primary" : "text-muted-foreground"}`}
            >
              {can ? (
                <Pencil aria-hidden className="size-4" />
              ) : (
                <Lock aria-hidden className="size-4" />
              )}
              {can ? d.edit : d.read}
            </span>
          </li>
        ))}
      </ul>
    </Frame>
  );
}

function Branch() {
  const d = demos.gempp;
  const [age, setAge] = useState(9);
  const branch = [...d.branches].reverse().find((b) => age >= b.from) ?? d.branches[0]!;
  return (
    <Frame title={d.title} hint={d.hint}>
      <p className="text-[clamp(5rem,14vw,8rem)] font-extrabold leading-none tracking-[-0.06em] tabular-nums">
        {age}
        <span className="ml-2 text-2xl font-bold tracking-tight">{d.unit}</span>
      </p>
      <input
        type="range"
        aria-label={d.slider}
        aria-valuetext={`${age} anos, ramo ${branch.name}`}
        min={7}
        max={21}
        value={age}
        onChange={(e) => setAge(Number(e.target.value))}
        className="mt-5 h-11 w-full cursor-pointer accent-ink"
      />
      <p className="mt-3 text-2xl font-extrabold tracking-tight">Ramo {branch.name}</p>
      <p className="font-medium">{branch.ages}</p>
    </Frame>
  );
}

export const demoFor: Record<DemoId, { Demo: () => React.JSX.Element; tone: string }> = {
  villela: { Demo: Pipeline, tone: "on-dark bg-primary text-white" },
  fgf: { Demo: Cases, tone: "on-dark bg-ink text-white" },
  matilha: { Demo: Roles, tone: "bg-pink text-ink" },
  gempp: { Demo: Branch, tone: "bg-lime text-ink" },
};
