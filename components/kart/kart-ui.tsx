import Link from "next/link";
import BrandWordmark from "@/components/brand-wordmark";
import {
  BookOpenText,
  Building2,
  Car,
  Headset,
  LayoutGrid,
  MapPin,
  MessageCircle,
  MonitorSmartphone,
  QrCode,
  Sparkles,
  Stethoscope,
  Truck,
  UtensilsCrossed,
  Wrench,
} from "lucide-react";
import type { KartSector, ServiceId } from "@/lib/kart";

const ICONS = {
  guzellik: Sparkles,
  nakliyat: Truck,
  servis: Wrench,
  klinik: Stethoscope,
  emlak: Building2,
  oto: Car,
  yemek: UtensilsCrossed,
  diger: LayoutGrid,
} as const;

const SERVICE_ICONS: Record<ServiceId, typeof Sparkles> = {
  web: MonitorSmartphone,
  harita: MapPin,
  yorumqr: QrCode,
  whatsapp: MessageCircle,
  qrmenu: BookOpenText,
  asistan: Headset,
};

export function SectorIcon({ icon, className }: { icon: KartSector["icon"]; className?: string }) {
  const I = ICONS[icon];
  return <I className={className} aria-hidden strokeWidth={1.7} />;
}

export function ServiceIcon({ id, className }: { id: ServiceId; className?: string }) {
  const I = SERVICE_ICONS[id];
  return <I className={className} aria-hidden strokeWidth={1.7} />;
}

/** Kartvizitteki logo; sadece /kart'a götürür (ana siteye çıkış yok). */
export function KartLogo({ className = "text-2xl" }: { className?: string }) {
  return (
    <Link href="/kart" aria-label="MakiCalls — sektörler">
      <BrandWordmark className={className} />
    </Link>
  );
}

/** Bölüm başlığı: küçük mor üst etiket + büyük başlık + opsiyonel açıklama */
export function KartHeading({ eyebrow, title, sub, id }: { eyebrow: string; title: string; sub?: string; id?: string }) {
  return (
    <div className="max-w-2xl">
      <p className="text-[11px] font-semibold uppercase tracking-[.22em] text-violet-400">{eyebrow}</p>
      <h2 id={id} className="kart-silver mt-2.5 text-[26px] font-semibold leading-[1.15] tracking-[-0.02em] sm:text-[34px]">
        {title}
      </h2>
      {sub && <p className="mt-3 text-[15px] leading-relaxed text-zinc-400 sm:text-base">{sub}</p>}
    </div>
  );
}

/** /kart sayfalarının alt bilgisi: ana siteye link yok. */
export function KartFooter() {
  return (
    <footer className="mt-16 border-t border-white/[.06] pt-6 text-xs leading-relaxed text-zinc-500">
      <p>© {new Date().getFullYear()} MakiCalls · Ekrem Hindioğlu</p>
      <p className="mt-1">Fiyatlara KDV dahil değildir. Bilgileriniz yalnızca size dönüş yapmak için kullanılır.</p>
    </footer>
  );
}
