import { Archive, Factory, Sprout, Truck, Warehouse, Wheat, type LucideIcon } from "lucide-react";

const icons: Record<string, LucideIcon> = {
  Agroalimentaire: Wheat,
  Industrie: Factory,
  Logistique: Warehouse,
  Archivage: Archive,
  Transport: Truck,
  Agriculture: Sprout,
};

export default function SectorIcon({ name, size = 16 }: { name: string; size?: number }) {
  const Icon = icons[name] ?? Factory;
  return <Icon size={size} aria-hidden="true" />;
}
