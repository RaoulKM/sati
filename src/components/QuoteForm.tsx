"use client";

import Image from "next/image";
import { useState, type FormEvent } from "react";
import { products } from "@/data/site";

const field =
  "rounded-[14px] border-[1.5px] border-[#D7DCE8] bg-white px-4 py-3.5 text-[15px] text-navy focus:border-navy";
const label = "flex flex-col gap-2 text-sm font-semibold";

type Status = "idle" | "sending" | "sent" | "error";

export default function QuoteForm({ defaultProduct }: { defaultProduct?: string }) {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    const data = Object.fromEntries(new FormData(e.currentTarget));
    try {
      const res = await fetch("/api/devis", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      setStatus(res.ok ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="flex flex-col items-start gap-3.5 py-5">
        <Image src="/images/sati-logo.png" alt="" width={72} height={72} />
        <h2 className="text-[34px] font-bold">
          Merci ! <span className="text-green-ink">Votre demande est bien reçue.</span>
        </h2>
        <p className="leading-relaxed text-ink">Un conseiller vous recontacte rapidement. Ensemble, emballons vos succès.</p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="cursor-pointer rounded-full border-2 border-navy bg-white px-5 py-3 font-semibold text-navy"
        >
          Nouvelle demande
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2">
      <h2 className="text-3xl font-bold sm:col-span-2">Demande de devis</h2>
      <label className={label}>
        Nom et prénom
        <input name="nom" type="text" required autoComplete="name" className={field} />
      </label>
      <label className={label}>
        Entreprise
        <input name="entreprise" type="text" autoComplete="organization" className={field} />
      </label>
      <label className={label}>
        Téléphone
        <input name="telephone" type="tel" required autoComplete="tel" className={field} />
      </label>
      <label className={label}>
        E-mail
        <input name="email" type="email" autoComplete="email" className={field} />
      </label>
      <label className={label}>
        Produit
        <select name="produit" defaultValue={defaultProduct ?? products[0].slug} className={field}>
          {products.map((p) => (
            <option key={p.slug} value={p.slug}>
              {p.title}
            </option>
          ))}
          <option value="sur-mesure">Sur mesure</option>
        </select>
      </label>
      <label className={label}>
        Cannelure
        <select name="cannelure" className={field}>
          <option>Simple cannelure</option>
          <option>Double cannelure</option>
          <option>Je ne sais pas</option>
        </select>
      </label>
      <label className={`${label} sm:col-span-2`}>
        Quantité, dimensions, impression, délai
        <textarea name="message" rows={4} required className={field} />
      </label>
      {status === "error" && (
        <p role="alert" className="font-semibold text-sati-red sm:col-span-2">
          L&apos;envoi a échoué. Réessayez ou appelez-nous au 691 83 42 86.
        </p>
      )}
      <button
        type="submit"
        disabled={status === "sending"}
        className="cursor-pointer rounded-full bg-green-ink py-4 text-base font-semibold text-white hover:bg-navy disabled:opacity-60 sm:col-span-2"
      >
        {status === "sending" ? "Envoi en cours…" : "Envoyer ma demande"}
      </button>
    </form>
  );
}
