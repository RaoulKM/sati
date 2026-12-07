"use client";

import Image from "next/image";
import { CircleAlert, Loader2, Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import { localize, products } from "@/data/site";
import type { Lang } from "@/i18n/config";
import { ui } from "@/i18n/ui";

const field =
  "w-full min-w-0 rounded-[14px] border-[1.5px] border-[#D7DCE8] bg-white px-4 py-3.5 text-base text-navy focus:border-navy";
const label = "flex min-w-0 flex-col gap-2 text-sm font-semibold";

type Status = "idle" | "sending" | "sent" | "error";

export default function QuoteForm({ defaultProduct, lang }: { defaultProduct?: string; lang: Lang }) {
  const f = ui[lang].form;
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    const data = { ...Object.fromEntries(new FormData(e.currentTarget)), langue: lang };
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
        <h2 className="text-[28px] font-bold md:text-[34px]">
          {f.thanks} <span className="text-green-ink">{f.received}</span>
        </h2>
        <p className="leading-relaxed text-ink">{f.followUp}</p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="cursor-pointer rounded-full border-2 border-navy bg-white px-5 py-3 font-semibold text-navy"
        >
          {f.again}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2">
      <h2 className="text-[26px] font-bold sm:col-span-2 sm:text-3xl">{f.title}</h2>
      <label className={label}>
        {f.name}
        <input name="nom" type="text" required autoComplete="name" className={field} />
      </label>
      <label className={label}>
        {f.company}
        <input name="entreprise" type="text" autoComplete="organization" className={field} />
      </label>
      <label className={label}>
        {f.phone}
        <input name="telephone" type="tel" required autoComplete="tel" className={field} />
      </label>
      <label className={label}>
        {f.email}
        <input name="email" type="email" autoComplete="email" className={field} />
      </label>
      <label className={label}>
        {f.product}
        <select name="produit" defaultValue={defaultProduct ?? products[0].slug} className={field}>
          {products.map((p) => (
            <option key={p.slug} value={p.slug}>
              {localize(p, lang).title}
            </option>
          ))}
          <option value="sur-mesure">{f.custom}</option>
        </select>
      </label>
      <label className={label}>
        {f.flute}
        <select name="cannelure" className={field}>
          {f.flutes.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
      </label>
      <label className={`${label} sm:col-span-2`}>
        {f.message}
        <textarea name="message" rows={4} required className={field} />
      </label>
      {status === "error" && (
        <p role="alert" className="flex items-start gap-2 font-semibold text-sati-red sm:col-span-2">
          <CircleAlert size={20} className="mt-0.5 shrink-0" aria-hidden="true" />
          {f.error}
        </p>
      )}
      <button
        type="submit"
        disabled={status === "sending"}
        className="flex cursor-pointer items-center justify-center gap-2 rounded-full bg-green-ink py-4 text-base font-semibold text-white hover:bg-navy disabled:opacity-60 sm:col-span-2"
      >
        {status === "sending" ? <Loader2 size={20} className="animate-spin" aria-hidden="true" /> : <Send size={20} aria-hidden="true" />}
        {status === "sending" ? f.sending : f.send}
      </button>
    </form>
  );
}
