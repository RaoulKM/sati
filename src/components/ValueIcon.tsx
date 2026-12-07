import { Award, Gauge, HeartHandshake, Leaf, Scale, type LucideIcon } from "lucide-react";

const icons: Record<string, LucideIcon> = {
  Qualité: Award,
  "Responsabilité environnementale": Leaf,
  Intégrité: Scale,
  Efficacité: Gauge,
  "Satisfaction client": HeartHandshake,
};

export default function ValueIcon({ title, size = 24 }: { title: string; size?: number }) {
  const Icon = icons[title] ?? Award;
  return <Icon size={size} aria-hidden="true" />;
}
