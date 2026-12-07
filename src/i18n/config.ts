export type Lang = "fr" | "en";
export const langs: Lang[] = ["fr", "en"];

/** Correspondance des pages entre le français (racine) et l'anglais (/en). */
export const routes = {
  home: { fr: "/", en: "/en" },
  products: { fr: "/produits", en: "/en/products" },
  quality: { fr: "/qualite", en: "/en/quality" },
  about: { fr: "/a-propos", en: "/en/about" },
  contact: { fr: "/contact", en: "/en/contact" },
  legal: { fr: "/mentions-legales", en: "/en/legal-notice" },
  privacy: { fr: "/confidentialite", en: "/en/privacy" },
  cookies: { fr: "/cookies", en: "/en/cookies" },
} as const;

export type RouteKey = keyof typeof routes;

export const href = (lang: Lang, key: RouteKey) => routes[key][lang];

export function langFromPath(pathname: string): Lang {
  return pathname === "/en" || pathname.startsWith("/en/") ? "en" : "fr";
}

/** Adresse de la même page dans l'autre langue. */
export function switchPath(pathname: string): string {
  const from = langFromPath(pathname);
  const to: Lang = from === "fr" ? "en" : "fr";
  for (const r of Object.values(routes)) {
    if (r[from] === pathname) return r[to];
  }
  return routes.home[to];
}

/** Liens hreflang pour le référencement. */
export function alternates(key: RouteKey, lang: Lang) {
  return {
    canonical: routes[key][lang],
    languages: { fr: routes[key].fr, en: routes[key].en, "x-default": routes[key].fr },
  };
}
