import Link from "next/link";
import type { ReactNode } from "react";
import { Cookie, FileText, ShieldCheck } from "lucide-react";
import PageHero from "./PageHero";
import { legal } from "@/data/site";
import { href, type Lang, type RouteKey } from "@/i18n/config";
import { ui } from "@/i18n/ui";

const pages: {
  key: RouteKey;
  label: "legal" | "privacy" | "cookies";
  icon: typeof FileText;
}[] = [
  { key: "legal", label: "legal", icon: FileText },
  { key: "privacy", label: "privacy", icon: ShieldCheck },
  { key: "cookies", label: "cookies", icon: Cookie },
];

export type LegalSection = { id: string; title: string; body: ReactNode };

/** Mise en page commune des pages juridiques : sommaire + sections lisibles. */
export default function LegalLayout({
  lang,
  current,
  title,
  intro,
  sections,
}: {
  lang: Lang;
  current: RouteKey;
  title: string;
  intro: string;
  sections: LegalSection[];
}) {
  const u = ui[lang];
  return (
    <>
      <PageHero
        crumb={`${u.legalLayout.home} / ${title}`}
        title={title}
        intro={intro}
      />
      <div className="mx-auto grid max-w-[1240px] grid-cols-1 gap-8 px-5 py-12 sm:px-8 md:py-16 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-14">
        <aside className="min-w-0 lg:sticky lg:top-28 lg:self-start">
          <nav
            aria-label={u.legalLayout.nav}
            className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 lg:mx-0 lg:flex-col lg:px-0"
          >
            {pages.map(({ key, label, icon: Icon }) => {
              const on = key === current;
              return (
                <Link
                  key={key}
                  href={href(lang, key)}
                  aria-current={on ? "page" : undefined}
                  className={`flex shrink-0 items-center gap-2.5 rounded-2xl px-4 py-3 text-sm font-semibold ${
                    on
                      ? "bg-navy text-white"
                      : "bg-mist text-navy hover:bg-line"
                  }`}
                >
                  <Icon size={18} aria-hidden="true" />
                  {u.footer[label]}
                </Link>
              );
            })}
          </nav>
          <div className="mt-6 hidden flex-col gap-1 border-l-2 border-line pl-4 lg:flex">
            <span className="mb-1 text-xs font-semibold uppercase tracking-[.14em] text-muted">
              {u.legalLayout.onPage}
            </span>
            {sections.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="py-1 text-sm text-ink hover:text-magenta-ink"
              >
                {s.title}
              </a>
            ))}
          </div>
        </aside>

        <article className="legal flex min-w-0 flex-col gap-10">
          {sections.map((s, i) => (
            <section key={s.id} id={s.id} className="scroll-mt-28">
              <h2 className="mb-3 flex items-baseline gap-3 text-2xl font-bold sm:text-[28px]">
                <span className="font-display text-base text-sati-magenta">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {s.title}
              </h2>
              <div className="flex flex-col gap-3 text-[15px] leading-relaxed text-ink">
                {s.body}
              </div>
            </section>
          ))}
          <p className="border-t border-line pt-6 text-sm text-muted">
            {u.legalLayout.updated}{" "}
            {lang === "en" ? legal.en.majLe : legal.majLe}.
          </p>
        </article>
      </div>
    </>
  );
}
