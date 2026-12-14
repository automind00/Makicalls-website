import Link from "next/link";
import BrandWordmark from "@/components/brand-wordmark";
import {
  Building2,
  Car,
  LayoutGrid,
  Smile,
  Sparkles,
  Truck,
  UtensilsCrossed,
  Wrench,
} from "lucide-react";
import type { KartSector } from "@/lib/kart";

const ICONS = {
  guzellik: Sparkles,
  nakliyat: Truck,
  servis: Wrench,
  dis: Smile,
  emlak: Building2,
  oto: Car,
  yemek: UtensilsCrossed,
  diger: LayoutGrid,
} as const;

export function SectorIcon({ icon, className }: { icon: KartSector["icon"]; className?: string }) {
  const I = ICONS[icon];
  return <I className={className} aria-hidden strokeWidth={1.8} />;
}

/** Kartvizitteki logo, /kart ana sayfasına link. */
export function KartLogo({ className = "text-2xl" }: { className?: string }) {
  return (
    <Link href="/kart" aria-label="MakiCalls">
      <BrandWordmark className={className} />
    </Link>
  );
}
