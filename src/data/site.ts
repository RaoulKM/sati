// Contenus du site SATI SARL (source : brochure institutionnelle 2026).
// Les valeurs entre crochets sont à compléter par l'entreprise.

export const contact = {
  address: "Akwa, à côté du palais Dika",
  postal: "BP 8261 Douala, Cameroun",
  phones: ["(+237) 233 420 370", "691 83 42 86", "657 101 418", "657 101 430"],
  whatsapp: "237657101418", // WhatsApp indiqué sur la page Facebook (657 101 418) : à confirmer
  emails: ["infos@sati-sarl.com", "satisocietesarl@yahoo.fr"],
  facebook: "https://www.facebook.com/Sati.sarl/",
};

export const slogan = "Ensemble, emballons vos succès.";

export const iso = {
  norme: "ISO 9001:2015",
  organisme: "SGS",
  numero: "[À compléter]",
  validite: "[jj/mm/aaaa]",
  perimetre:
    "Conception et fabrication d'emballages en carton ondulé. [À confirmer selon le certificat]",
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
};

export const categories: { id: ProductCategory | "all"; label: string }[] = [
  { id: "all", label: "Tous les produits" },
  { id: "ondule", label: "Carton ondulé" },
  { id: "agro", label: "Agroalimentaire" },
  { id: "boissons", label: "Boissons" },
  { id: "bureau", label: "Bureau" },
];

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
  },
];

export const sectors = [
  { name: "Agroalimentaire", color: brand.red },
  { name: "Industrie", color: brand.yellow },
  { name: "Logistique", color: brand.green },
  { name: "Archivage", color: brand.blue },
  { name: "Transport", color: brand.magenta },
  { name: "Agriculture", color: brand.green },
];

export const values = [
  { title: "Qualité", text: "Garantir des produits conformes aux exigences les plus élevées.", color: brand.red },
  { title: "Responsabilité environnementale", text: "Promouvoir des solutions durables et respectueuses de l'environnement.", color: brand.green },
  { title: "Intégrité", text: "Agir avec transparence, éthique et professionnalisme.", color: brand.blue },
  { title: "Efficacité", text: "Optimiser nos processus pour offrir performance et réactivité.", color: brand.yellow },
  { title: "Satisfaction client", text: "Placer les besoins de nos clients au cœur de nos priorités.", color: brand.magenta },
];

export const commitments = [
  { text: "Comprendre précisément les besoins spécifiques de chaque client", color: brand.red },
  { text: "Concevoir des emballages adaptés aux exigences de protection et de transport", color: brand.yellow },
  { text: "Optimiser les coûts sans compromettre la qualité", color: brand.green },
  { text: "Contribuer à une logistique plus efficace et durable", color: brand.blue },
  { text: "Élever constamment nos standards de qualité", color: brand.magenta },
];

export const visionGoals = [
  "Renforcer notre présence sur le marché sous-régional",
  "Anticiper les évolutions des besoins en emballage",
  "Contribuer activement au développement des chaînes logistiques locales",
];

export const navLinks = [
  { href: "/", label: "Accueil" },
  { href: "/produits", label: "Produits" },
  { href: "/qualite", label: "Qualité" },
  { href: "/a-propos", label: "À propos" },
];
