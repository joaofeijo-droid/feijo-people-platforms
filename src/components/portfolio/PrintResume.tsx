import {
  about,
  certifications,
  contact,
  credentials,
  education,
  person,
  projects,
  timeline,
} from "./data";

/** Currículo que só aparece na impressão ou ao salvar em PDF. */
export function PrintResume() {
  const h = "mb-2 mt-5 border-b border-black pb-1 text-[12pt] font-bold";
  return (
    <div className="print-only">
      <p className="text-[22pt] font-extrabold leading-tight">{person.name}</p>
      <p>
        {person.place} | {contact.whatsappLabel} | {contact.email} | linkedin.com/
        {contact.linkedinLabel}
      </p>
      {about.paragraphs.map((p) => (
        <p key={p} className="mt-2">
          {p}
        </p>
      ))}
      <p className={h}>Experiência e projetos</p>
      {timeline.map((t) => (
        <div key={t.org} className="mb-2 break-inside-avoid">
          <p className="font-bold">
            {t.org} ({t.period})
          </p>
          <p>
            {t.role}. {t.text}
          </p>
        </div>
      ))}
      <p className={h}>Plataformas</p>
      {projects.map((p) => (
        <p key={p.id} className="mb-1 break-inside-avoid">
          <b>{p.name}</b>, {p.client}. {p.after}
        </p>
      ))}
      <p className={h}>{credentials.education}</p>
      {education.map((e) => (
        <p key={e.title}>
          {e.title}. {e.org}
        </p>
      ))}
      <p className={h}>{credentials.certifications}</p>
      <p>{certifications.join("; ")}.</p>
    </div>
  );
}
