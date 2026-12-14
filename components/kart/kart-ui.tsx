import Link from "next/link";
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

/** Kartvizitteki logo: gümüş "Maki", mor "Calls", i harfinin üstünde ses dalgası. */
export function KartLogo({ className = "text-2xl" }: { className?: string }) {
  return (
    <Link href="/kart" aria-label="MakiCalls" className={`inline-flex items-end font-bold tracking-tight leading-none ${className}`}>
      <span className="bg-gradient-to-b from-white via-zinc-200 to-zinc-400 bg-clip-text text-transparent">
        Mak
        <span className="relative inline-block">
          ı
          <span className="absolute left-1/2 bottom-[86%] flex h-[0.24em] -translate-x-1/2 items-center gap-[0.032em]" aria-hidden>
            {[45, 75, 100, 75, 45].map((h, i) => (
              <span key={i} className="block w-[0.045em] rounded-full bg-violet-500" style={{ height: `${h}%` }} />
            ))}
          </span>
        </span>
      </span>
      <span className="bg-gradient-to-b from-violet-400 via-violet-500 to-violet-700 bg-clip-text text-transparent">Calls</span>
    </Link>
  );
}
