import { Archive, Boxes, Layers, Wheat, Wine, type LucideIcon } from "lucide-react";
import type { ProductCategory } from "@/data/site";

export const categoryIcons: Record<ProductCategory | "all", LucideIcon> = {
  all: Boxes,
  ondule: Layers,
  agro: Wheat,
  boissons: Wine,
  bureau: Archive,
};
