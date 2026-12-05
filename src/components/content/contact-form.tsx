"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { submitContact } from "@/lib/api/public";

const schema = z.object({
  subject: z.string().min(1, "Le sujet est requis"),
  name: z.string().min(1, "Le nom est requis"),
  email: z.string().email("Adresse e-mail invalide").optional().or(z.literal("")),
  phone: z.string().optional(),
  message: z.string().min(1, "Le message est requis"),
});
type FormValues = z.infer<typeof schema>;

const inputClass =
  "w-full rounded-md border border-surface-border-dark px-4 py-2.5 text-[15px] text-ink-500 focus:border-secondary-500 focus:outline-none";

export function ContactForm() {
  const [sent, setSent] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  async function onSubmit(values: FormValues) {
    try {
      await submitContact(values);
      setSent(true);
      reset();
    } catch {
      toast.error("Échec de l'envoi du message. Veuillez réessayer.");
    }
  }

  if (sent) {
    return (
      <div className="rounded-xl border border-accent-green-500 bg-accent-green-500/10 p-8 text-center">
        <h2 className="m-0 text-xl font-bold text-primary-500">Message envoyé</h2>
        <p className="mt-2 text-ink-600">Nous avons bien reçu votre message et reviendrons vers vous rapidement.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
      <h2 className="m-0 font-serif text-[28px] font-semibold text-primary-500">Formulaire de contact</h2>
      <label className="flex flex-col gap-1.5 text-[15px] font-semibold text-ink-500">
        Sujet du message *
        <input className={inputClass} {...register("subject")} />
        {errors.subject ? <span className="text-sm font-normal text-flag-red-500">{errors.subject.message}</span> : null}
      </label>
      <label className="flex flex-col gap-1.5 text-[15px] font-semibold text-ink-500">
        Nom et prénom *
        <input className={inputClass} {...register("name")} />
        {errors.name ? <span className="text-sm font-normal text-flag-red-500">{errors.name.message}</span> : null}
      </label>
      <label className="flex flex-col gap-1.5 text-[15px] font-semibold text-ink-500">
        Adresse e-mail
        <input type="email" className={inputClass} {...register("email")} />
        {errors.email ? <span className="text-sm font-normal text-flag-red-500">{errors.email.message}</span> : null}
      </label>
      <label className="flex flex-col gap-1.5 text-[15px] font-semibold text-ink-500">
        Téléphone
        <input className={inputClass} {...register("phone")} />
      </label>
      <label className="flex flex-col gap-1.5 text-[15px] font-semibold text-ink-500">
        Message *
        <textarea rows={6} className={inputClass} {...register("message")} />
        {errors.message ? <span className="text-sm font-normal text-flag-red-500">{errors.message.message}</span> : null}
      </label>
      <button
        type="submit"
        disabled={isSubmitting}
        className="self-start rounded-md bg-secondary-500 px-6 py-3 font-semibold text-white hover:bg-primary-500 disabled:opacity-60"
      >
        Envoyer le message
      </button>
    </form>
  );
}
