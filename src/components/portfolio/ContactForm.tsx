import { useState, type FormEvent } from "react";
import { z } from "zod";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { form as copy } from "./data";

const schema = z.object({
  name: z.string().trim().min(1, copy.errors.name).max(100),
  email: z.string().trim().email(copy.errors.email).max(255),
  company: z.string().trim().max(120),
  project_type: z.string().trim().max(60),
  message: z.string().trim().min(1, copy.errors.message).max(2000),
});

const types = copy.types;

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
      toast.error(parsed.error.issues[0]?.message ?? copy.errors.generic);
      return;
    }
    setSending(true);
    const { error } = await supabase.from("contact_messages").insert({
      ...parsed.data,
      company: parsed.data.company || null,
    });
    setSending(false);
    if (error) {
      toast.error(copy.errors.send);
      return;
    }
    setDone(true);
  }

  if (done)
    return (
      <div
        role="status"
        className="flex min-h-80 flex-col justify-center rounded-lg bg-card p-8 text-foreground"
      >
        <h3 className="text-3xl font-extrabold tracking-tight">{copy.doneTitle}</h3>
        <p className="mt-3 text-muted-foreground">{copy.doneText}</p>
      </div>
    );

  const field = "h-12 bg-background text-base md:text-base";
  return (
    <form onSubmit={onSubmit} className="grid gap-5 rounded-lg bg-card p-6 text-foreground md:p-9">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="grid gap-2">
          <Label htmlFor="name">{copy.name}</Label>
          <Input
            id="name"
            name="name"
            autoComplete="name"
            maxLength={100}
            required
            className={field}
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="email">{copy.email}</Label>
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            maxLength={255}
            required
            className={field}
          />
        </div>
      </div>
      <div className="grid gap-2">
        <Label htmlFor="company">{copy.company}</Label>
        <Input
          id="company"
          name="company"
          autoComplete="organization"
          maxLength={120}
          className={field}
        />
      </div>
      <fieldset>
        <legend className="mb-2 text-sm font-medium">{copy.type}</legend>
        <div className="flex flex-wrap gap-2">
          {types.map((t) => (
            <button
              key={t}
              type="button"
              aria-pressed={type === t}
              onClick={() => setType(t)}
              className={`min-h-11 rounded-md border px-3.5 text-sm font-medium transition-colors ${type === t ? "border-primary bg-primary text-primary-foreground" : "border-input hover:border-primary"}`}
            >
              {t}
            </button>
          ))}
        </div>
      </fieldset>
      <div className="grid gap-2">
        <Label htmlFor="message">{copy.message}</Label>
        <Textarea
          id="message"
          name="message"
          rows={5}
          maxLength={2000}
          required
          placeholder={copy.placeholder}
          className="bg-background text-base md:text-base"
        />
      </div>
      <Button
        type="submit"
        disabled={sending}
        className="h-12 justify-self-start px-7 text-base font-bold"
      >
        {sending ? copy.sending : copy.submit}
      </Button>
    </form>
  );
}
