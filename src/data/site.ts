// Contenus du site SATI SARL (source : brochure institutionnelle 2026).
// Les valeurs entre crochets sont à compléter par l'entreprise.

export const contact = {
  address: "Akwa, à côté du palais Dika",
  postal: "BP 8261 Douala, Cameroun",
  phones: ["(+237) 233 420 370", "691 83 42 86", "657 101 418", "657 101 430"],
  whatsapp: "237657101418", // WhatsApp indiqué sur la page Facebook (657 101 418) : à confirmer
  emails: ["infos@sati-sarl.com", "satisocietesarl@yahoo.fr"],
  facebook: "https://www.facebook.com/Sati.sarl/",
  en: { address: "Akwa, next to the Dika palace", postal: "PO Box 8261 Douala, Cameroon" },
};

/** Adresse dans la langue demandée. */
export const addressOf = (lang: "fr" | "en") =>
  lang === "en" ? contact.en : { address: contact.address, postal: contact.postal };

export const slogan = "Ensemble, emballons vos succès.";

export const iso = {
  norme: "ISO 9001:2015",
  organisme: "SGS",
  numero: "[À compléter]",
  validite: "[jj/mm/aaaa]",
  perimetre:
    "Conception et fabrication d'emballages en carton ondulé. [À confirmer selon le certificat]",
  perimetreEn: "Design and manufacture of corrugated cardboard packaging. [To be confirmed from the certificate]",
  /** Sources officielles qui décrivent la norme et la certification. */
  sources: [
    {
      label: "La norme ISO 9001:2015",
      by: "ISO, Organisation internationale de normalisation",
      en: { label: "The ISO 9001:2015 standard", by: "ISO, International Organization for Standardization" },
      href: "https://www.iso.org/standard/62085.html",
    },
    {
      label: "La certification ISO 9001",
      by: "SGS, organisme certificateur",
      en: { label: "ISO 9001 certification", by: "SGS, certification body" },
      href: "https://www.sgs.com/en/services/iso-9001-certification-quality-management-systems",
    },
  ],
};

/** Informations légales : à compléter avec les documents de l'entreprise. */
export const legal = {
  raisonSociale: "SATI SARL (Société Africaine de Transformation Industrielle)",
  forme: "Société à responsabilité limitée (SARL)",
  capital: "[À compléter] FCFA",
  rccm: "[À compléter]",
  niu: "[À compléter]",
  directeur: "[Nom du gérant / directeur de la publication]",
  hebergeur: {
    nom: "Vercel Inc.",
    adresse: "440 N Barranca Ave #4133, Covina, CA 91723, États-Unis",
    site: "https://vercel.com",
  },
  majLe: "7 décembre 2026",
  en: {
    forme: "Limited liability company (SARL)",
    capital: "[To be completed] XAF",
    hebergeurAdresse: "440 N Barranca Ave #4133, Covina, CA 91723, United States",
    majLe: "7 December 2026",
  },
};

export const brand = {
  red: "#ED1C24",
  yellow: "#FCDB5E",
  green: "#4CBD38",
  blue: "#52AFE6",
  magenta: "#EC008C",
};

export type ProductCategory = "ondule" | "agro" | "boissons" | "bureau";

export type Product = {
  slug: string;
  category: ProductCategory;
  categoryLabel: string;
  color: string;
  image: string;
  title: string;
  short: string;
  description: string;
  advantages: string;
  applications: string;
  /** Version anglaise */
  en: { categoryLabel: string; title: string; short: string; description: string; advantages: string; applications: string };
};

export const categories: { id: ProductCategory | "all"; label: string; en: string }[] = [
  { id: "all", label: "Tous les produits", en: "All products" },
  { id: "ondule", label: "Carton ondulé", en: "Corrugated board" },
  { id: "agro", label: "Agroalimentaire", en: "Food & farming" },
  { id: "boissons", label: "Boissons", en: "Beverages" },
  { id: "bureau", label: "Bureau", en: "Office" },
];

/** Produit dans la langue demandée. */
export function localize(p: Product, lang: "fr" | "en"): Product {
  return lang === "en" ? { ...p, ...p.en } : p;
}

export const products: Product[] = [
  {
    slug: "carton-brun-simple",
    category: "ondule",
    categoryLabel: "Carton ondulé",
    color: brand.green,
    image: "/images/carton-ondule.jpg",
    title: "Carton ondulé brun · simple cannelure",
    short: "Léger, économique, bonne résistance",
    description: "Une couche ondulée entre deux feuilles planes.",
    advantages: "Léger, économique, bonne résistance",
    applications: "Produits alimentaires, articles ménagers, industrie légère",
    en: {
      categoryLabel: "Corrugated board",
      title: "Brown corrugated board · single wall",
      short: "Light, economical, good strength",
      description: "One fluted layer between two flat liners.",
      advantages: "Light, economical, good strength",
      applications: "Food products, household goods, light industry",
    },
  },
  {
    slug: "carton-brun-double",
    category: "ondule",
    categoryLabel: "Carton ondulé",
    color: brand.green,
    image: "/images/cannelure.jpg",
    title: "Carton ondulé brun · double cannelure",
    short: "Haute résistance, charges lourdes",
    description: "Deux couches ondulées pour les charges exigeantes.",
    advantages: "Haute résistance, charges lourdes, protection optimale",
    applications: "Produits lourds, exportation, stockage longue durée",
    en: {
      categoryLabel: "Corrugated board",
      title: "Brown corrugated board · double wall",
      short: "High strength, heavy loads",
      description: "Two fluted layers for demanding loads.",
      advantages: "High strength, heavy loads, maximum protection",
      applications: "Heavy goods, export, long-term storage",
    },
  },
  {
    slug: "carton-blanc",
    category: "ondule",
    categoryLabel: "Carton ondulé",
    color: brand.blue,
    image: "/images/produits/ouvert.jpg",
    title: "Carton ondulé blanc",
    short: "Simple ou double cannelure, surface imprimable",
    description: "Simple et double cannelure, surface blanche pour l'impression.",
    advantages: "Esthétique premium, impression de qualité",
    applications: "Pharmaceutique, cosmétique, agroalimentaire",
    en: {
      categoryLabel: "Corrugated board",
      title: "White corrugated board",
      short: "Single or double wall, printable surface",
      description: "Single and double wall, white surface for printing.",
      advantages: "Premium look, high-quality printing",
      applications: "Pharmaceuticals, cosmetics, food",
    },
  },
  {
    slug: "plaque-cartonnee",
    category: "ondule",
    categoryLabel: "Carton ondulé",
    color: brand.yellow,
    image: "/images/produits/plaques.jpg",
    title: "Plaque cartonnée",
    short: "Intercalaire, protection, renfort",
    description: "Plaque de protection polyvalente.",
    advantages: "Polyvalente, résistante",
    applications: "Intercalaire, protection, renfort",
    en: {
      categoryLabel: "Corrugated board",
      title: "Corrugated sheet",
      short: "Layer pad, protection, reinforcement",
      description: "Versatile protective sheet.",
      advantages: "Versatile, strong",
      applications: "Layer pads, protection, reinforcement",
    },
  },
  {
    slug: "caisse-poussins",
    category: "agro",
    categoryLabel: "Agroalimentaire",
    color: brand.red,
    image: "/images/produits/poussins.jpg",
    title: "Caisse à poussins",
    short: "Aérations, montage rapide, transport sécurisé",
    description: "Transport sécurisé des poussins, dimensions personnalisables.",
    advantages: "Bonne ventilation, réduction du stress, montage rapide",
    applications: "Couvoirs, élevages, aviculture",
    en: {
      categoryLabel: "Food & farming",
      title: "Chick box",
      short: "Air holes, quick assembly, safe transport",
      description: "Safe transport of day-old chicks, custom dimensions.",
      advantages: "Good ventilation, less stress, quick assembly",
      applications: "Hatcheries, farms, poultry",
    },
  },
  {
    slug: "carton-vin",
    category: "boissons",
    categoryLabel: "Boissons",
    color: brand.magenta,
    image: "/images/produits/vin-dessus.jpg",
    title: "Carton à vin avec cloison",
    short: "Avec cloisons, protection des bouteilles",
    description: "Séparateurs internes pour chaque bouteille.",
    advantages: "Protection des bouteilles, transport sécurisé",
    applications: "Vins, spiritueux, boissons",
    en: {
      categoryLabel: "Beverages",
      title: "Wine box with dividers",
      short: "With dividers, bottle protection",
      description: "Inner dividers for each bottle.",
      advantages: "Bottle protection, safe transport",
      applications: "Wines, spirits, beverages",
    },
  },
  {
    slug: "mallette-3-bouteilles",
    category: "boissons",
    categoryLabel: "Boissons",
    color: brand.magenta,
    image: "/images/produits/mallette.jpg",
    title: "Mallette 3 bouteilles",
    short: "Avec poignée, aspect commercial",
    description: "Carton avec poignée, style mallette.",
    advantages: "Facile à transporter, aspect commercial",
    applications: "Coffrets cadeaux, promotion",
    en: {
      categoryLabel: "Beverages",
      title: "3-bottle carry case",
      short: "With handle, retail look",
      description: "Box with a handle, carry-case style.",
      advantages: "Easy to carry, retail look",
      applications: "Gift boxes, promotions",
    },
  },
  {
    slug: "barquette",
    category: "boissons",
    categoryLabel: "Boissons",
    color: brand.yellow,
    image: "/images/produits/barquette.jpg",
    title: "Barquette (plateau à canettes)",
    short: "Plateaux à canettes empilables",
    description:
      "Transport, stockage et présentation en magasin des canettes et bouteilles.",
    advantages: "Légère, aérée, empilable, personnalisable",
    applications: "Brasseries, boissons, grande distribution",
    en: {
      categoryLabel: "Beverages",
      title: "Can tray",
      short: "Stackable can trays",
      description: "Transport, storage and in-store display of cans and bottles.",
      advantages: "Light, ventilated, stackable, customizable",
      applications: "Breweries, beverages, retail chains",
    },
  },
  {
    slug: "boite-archives",
    category: "bureau",
    categoryLabel: "Bureau",
    color: brand.blue,
    image: "/images/produits/archives.jpg",
    title: "Boîte d'archives",
    short: "Résistante, zone d'identification",
    description: "Essentielle pour la gestion documentaire, formats variés.",
    advantages: "Optimisation de l'espace, protection durable, classement efficace",
    applications: "Administrations, banques, entreprises",
    en: {
      categoryLabel: "Office",
      title: "Archive box",
      short: "Sturdy, labelling area",
      description: "Essential for document management, various sizes.",
      advantages: "Space saving, long-lasting protection, efficient filing",
      applications: "Public administrations, banks, companies",
    },
  },
];

export const sectors = [
  { name: "Agroalimentaire", en: "Food industry", color: brand.red },
  { name: "Industrie", en: "Industry", color: brand.yellow },
  { name: "Logistique", en: "Logistics", color: brand.green },
  { name: "Archivage", en: "Archiving", color: brand.blue },
  { name: "Transport", en: "Transport", color: brand.magenta },
  { name: "Agriculture", en: "Agriculture", color: brand.green },
];

export const values = [
  { title: "Qualité", text: "Garantir des produits conformes aux exigences les plus élevées.", color: brand.red,
    en: { title: "Quality", text: "Delivering products that meet the highest standards." } },
  { title: "Responsabilité environnementale", text: "Promouvoir des solutions durables et respectueuses de l'environnement.", color: brand.green,
    en: { title: "Environmental responsibility", text: "Promoting sustainable, environmentally friendly solutions." } },
  { title: "Intégrité", text: "Agir avec transparence, éthique et professionnalisme.", color: brand.blue,
    en: { title: "Integrity", text: "Acting with transparency, ethics and professionalism." } },
  { title: "Efficacité", text: "Optimiser nos processus pour offrir performance et réactivité.", color: brand.yellow,
    en: { title: "Efficiency", text: "Optimising our processes for performance and responsiveness." } },
  { title: "Satisfaction client", text: "Placer les besoins de nos clients au cœur de nos priorités.", color: brand.magenta,
    en: { title: "Customer satisfaction", text: "Putting our customers' needs at the heart of our priorities." } },
];

export const commitments = [
  { text: "Comprendre précisément les besoins spécifiques de chaque client", en: "Understand each customer's specific needs precisely", color: brand.red },
  { text: "Concevoir des emballages adaptés aux exigences de protection et de transport", en: "Design packaging suited to protection and transport requirements", color: brand.yellow },
  { text: "Optimiser les coûts sans compromettre la qualité", en: "Optimise costs without compromising quality", color: brand.green },
  { text: "Contribuer à une logistique plus efficace et durable", en: "Contribute to more efficient and sustainable logistics", color: brand.blue },
  { text: "Élever constamment nos standards de qualité", en: "Constantly raise our quality standards", color: brand.magenta },
];

export const visionGoalsEn = [
  "Strengthen our presence in the sub-regional market",
  "Anticipate changing packaging needs",
  "Actively contribute to developing local supply chains",
];

export const visionGoals = [
  "Renforcer notre présence sur le marché sous-régional",
  "Anticiper les évolutions des besoins en emballage",
  "Contribuer activement au développement des chaînes logistiques locales",
];

/** @deprecated remplacé par src/i18n/config.ts */
export const navLinks = [
  { href: "/", label: "Accueil" },
  { href: "/produits", label: "Produits" },
  { href: "/qualite", label: "Qualité" },
  { href: "/a-propos", label: "À propos" },
];
