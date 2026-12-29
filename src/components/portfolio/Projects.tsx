import { ActionLink } from "@/components/feijo/ActionLink";
import { moreProjects, projects, projectsIntro } from "./data";
import { demoFor } from "./ProjectDemos";

export function Projects() {
  return (
    <section id="projetos" className="wrap py-20 md:py-32">
      <h2 className="h-section max-w-[16ch]">{projectsIntro.title}</h2>
      <p className="mt-5 max-w-[60ch] text-lg leading-relaxed text-muted-foreground">
        {projectsIntro.text}
      </p>

      <div className="mt-16 grid gap-20 md:mt-20 md:gap-28">
        {projects.map((p) => {
          const { Demo, tone } = demoFor[p.id];
          return (
            <article
              key={p.id}
              aria-labelledby={`p-${p.id}`}
              className="grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:gap-16"
            >
              <div className="flex flex-col">
                <p className="font-semibold text-muted-foreground">{p.client}</p>
                <h3
                  id={`p-${p.id}`}
                  className="mt-1 text-4xl font-extrabold leading-none tracking-[-0.04em] md:text-5xl"
                >
                  {p.name}
                </h3>
                <p className="mt-4 text-xl font-semibold leading-snug">{p.tagline}</p>
                <dl className="mt-7 grid gap-5 leading-relaxed">
                  <div>
                    <dt className="font-bold">{projectsIntro.before}</dt>
                    <dd className="mt-1 text-muted-foreground">{p.before}</dd>
                  </div>
                  <div className="border-l-4 border-primary pl-4">
                    <dt className="font-bold">{projectsIntro.after}</dt>
                    <dd className="mt-1">{p.after}</dd>
                  </div>
                </dl>
                <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-1.5 text-sm font-semibold">
                  {p.features.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
                <div className="mt-7">
                  {p.link ? (
                    <ActionLink variant="ink" href={p.link.url}>
                      {p.link.label}
                    </ActionLink>
                  ) : (
                    <p className="font-semibold text-muted-foreground">{p.note}</p>
                  )}
                </div>
              </div>
              <div className={`overflow-hidden rounded-lg ${tone}`}>
                <Demo />
              </div>
            </article>
          );
        })}
      </div>

      <h3 className="mt-24 text-3xl font-extrabold tracking-tight md:mt-32">
        {moreProjects.title}
      </h3>
      <ul className="mt-8 grid gap-8 md:grid-cols-3 md:gap-10">
        {moreProjects.items.map((m) => (
          <li key={m.name}>
            <h4 className="text-xl font-bold">{m.name}</h4>
            <p className="mt-2 leading-relaxed text-muted-foreground">{m.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
