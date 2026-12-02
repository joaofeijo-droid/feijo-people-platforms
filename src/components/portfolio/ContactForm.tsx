import { useState, type FormEvent } from "react";
import { z } from "zod";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

const schema = z.object({
  name: z.string().trim().min(1, "Informe seu nome").max(100),
  email: z.string().trim().email("E-mail inválido").max(255),
  company: z.string().trim().max(120),
  project_type: z.string().trim().max(60),
  message: z.string().trim().min(1, "Conte um pouco sobre o projeto").max(2000),
});

const types = ["Software interno", "Plataforma web", "Automação com IA", "Consultoria em RH", "Outro"];

export function ContactForm() {
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);
  const [type, setType] = useState(types[0] ?? "");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const parsed = schema.safeParse({
      name: fd.get("name") ?? "",
      email: fd.get("email") ?? "",
      company: fd.get("company") ?? "",
      project_type: type,
      message: fd.get("message") ?? "",
    });
    if (!parsed.success) {
      toast.error(parsed.error.issues[0]?.message ?? "Verifique os campos");
      return;
    }
    setSending(true);
    const { error } = await supabase.from("contact_messages").insert({
      ...parsed.data,
      company: parsed.data.company || null,
    });
    setSending(false);
    if (error) {
      toast.error("Não foi possível enviar agora. Tente pelo WhatsApp.");
      return;
    }
    setDone(true);
  }

  if (done)
    return (
      <div className="bento-card flex min-h-80 flex-col justify-center p-8">
        <p className="font-mono text-xs uppercase tracking-widest text-primary">Mensagem recebida</p>
        <h3 className="mt-3 font-serif text-4xl">Obrigado pelo contato.</h3>
        <p className="mt-3 text-muted-foreground">Vou ler com atenção e responder pelo e-mail informado.</p>
      </div>
    );

  return (
    <form onSubmit={onSubmit} className="bento-card grid gap-5 p-6 md:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="grid gap-2"><Label htmlFor="name">Nome</Label><Input id="name" name="name" maxLength={100} required /></div>
        <div className="grid gap-2"><Label htmlFor="email">E-mail</Label><Input id="email" name="email" type="email" maxLength={255} required /></div>
      </div>
      <div className="grid gap-2"><Label htmlFor="company">Empresa (opcional)</Label><Input id="company" name="company" maxLength={120} /></div>
      <fieldset className="grid gap-2">
        <legend className="mb-2 text-sm font-medium">Tipo de projeto</legend>
        <div className="flex flex-wrap gap-2">
          {types.map((t) => (
            <button key={t} type="button" aria-pressed={type === t} onClick={() => setType(t)}
              className={`rounded-full border px-3 py-1.5 text-sm transition-colors ${type === t ? "border-primary bg-primary text-primary-foreground" : "border-border text-muted-foreground hover:border-primary/50 hover:text-foreground"}`}>
              {t}
            </button>
          ))}
        </div>
      </fieldset>
      <div className="grid gap-2"><Label htmlFor="message">Mensagem</Label><Textarea id="message" name="message" rows={5} maxLength={2000} required placeholder="Qual processo hoje dá mais trabalho na sua empresa?" /></div>
      <Button type="submit" size="lg" disabled={sending} className="justify-self-start rounded-full">
        {sending ? "Enviando…" : "Enviar mensagem"}
      </Button>
    </form>
  );
}
