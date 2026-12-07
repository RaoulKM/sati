import type { ReactNode } from "react";

/** En-tête de page bleu nuit à bord courbe, comme la couverture de la brochure. */
export default function PageHero({
  crumb,
  title,
  intro,
  children,
  aside,
}: {
  crumb: string;
  title: ReactNode;
  intro?: ReactNode;
  children?: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <section className="hero-curve bg-navy text-white">
      <div className="mx-auto flex max-w-[1240px] flex-wrap items-center gap-10 px-8 pb-[100px] pt-14">
        <div className="flex min-w-0 flex-[1_1_560px] flex-col gap-4">
          <span className="kicker text-sati-blue">{crumb}</span>
          <h1 className="text-5xl font-extrabold md:text-6xl">{title}</h1>
          {intro && <p className="max-w-[600px] text-[17px] leading-relaxed text-[#D5DBEA]">{intro}</p>}
          {children}
        </div>
        {aside}
      </div>
    </section>
  );
}
