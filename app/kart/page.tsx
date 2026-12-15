import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Clock, Gift, KeyRound } from "lucide-react";
import KartCta from "@/components/kart/kart-cta";
import { KartFounder } from "@/components/kart/kart-founder";
import { KartFooter, KartLogo, SectorIcon, ServiceIcon } from "@/components/kart/kart-ui";
import { KART_SECTORS, KART_SERVICES, kartWaLink, type ServiceId } from "@/lib/kart";

export const metadata: Metadata = {
  title: "İşletmenize dijital çözümler",
  description:
    "Sektörünüzü seçin: web sitesi, Google Haritalar profili, yorum QR'ı, WhatsApp kurulumu ve daha fazlası. Fiyatlar açık, web sitesi için ücretsiz taslak.",
  alternates: { canonical: "https://makicallsai.com/kart" },
  robots: { index: false, follow: false }, // kartvizit QR sayfası; aramada ana siteyle yarışmasın
};

const TRUST = [
  { icon: Gift, title: "Ücretsiz taslak", desc: "Beğenmezseniz ücret yok" },
  { icon: Clock, title: "Hızlı teslim", desc: "Site 3–5 iş günü" },
  { icon: KeyRound, title: "Her şey sizin", desc: "Alan adı ve hesaplar" },
];

const OVERVIEW: ServiceId[] = ["web", "harita", "yorumqr", "whatsapp", "qrmenu", "asistan"];

function priceLabel(id: ServiceId) {
  const p = KART_SERVICES[id].price;
  if (p.kind === "packages") return `${p.from}'den`;
  if (p.kind === "fixed") return p.amount;
  return p.label;
}

function Overview({ className = "" }: { className?: string }) {
  return (
          <aside className={`kart-card rounded-[26px] p-2 ${className}`} aria-label="Hizmetlerimiz">
            <p className="px-4 pb-2 pt-3 text-[11px] font-semibold uppercase tracking-[.22em] text-zinc-500">Neler yapıyoruz</p>
            <ul>
              {OVERVIEW.map((id) => (
                <li key={id} className="flex items-center gap-3 rounded-2xl px-4 py-3 odd:bg-white/[.025]">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-violet-500/15 ring-1 ring-inset ring-violet-400/20">
                    <ServiceIcon id={id} className="h-[18px] w-[18px] text-violet-300" />
                  </span>
                  <span className="flex-1 text-[14.5px] font-medium text-zinc-100">{KART_SERVICES[id].name}</span>
                  <span className="text-[13px] tabular-nums text-zinc-400">{priceLabel(id)}</span>
                </li>
              ))}
            </ul>
          </aside>
  );
}

export default function KartPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#09090b] pb-32 text-white">
      <div aria-hidden className="kart-grid-bg pointer-events-none absolute inset-x-0 top-0 h-[680px]" />
      <div aria-hidden className="pointer-events-none absolute -top-48 left-1/2 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-violet-600/25 blur-[140px]" />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <header className="flex items-center justify-between pt-5 sm:pt-7">
          <KartLogo className="text-[26px] sm:text-[28px]" />
          <span className="rounded-full border border-white/10 bg-white/[.03] px-3 py-1.5 text-xs text-zinc-400">Yerel işletmeler için</span>
        </header>

        {/* HERO */}
        <section className="grid items-center gap-10 pt-12 sm:pt-16 lg:grid-cols-[1.2fr_.8fr] lg:gap-16 lg:pt-20">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[.22em] text-violet-400">Web · Google · WhatsApp · QR</p>
            <h1 className="mt-4 text-[38px] font-semibold leading-[1.04] tracking-[-0.035em] sm:text-[54px] lg:text-[64px]">
              {/* Safari: gradyanlı yazılar iç içe değil, yan yana */}
              <span className="kart-silver">İşletmeniz uyurken de </span>
              <span className="kart-violet">müşteri</span>
              <span className="kart-silver"> karşılasın.</span>
            </h1>
            <p className="mt-5 max-w-xl text-[16px] leading-relaxed text-zinc-400 sm:text-[17px]">
              Sektörünüzü seçin; işinize uygun çözümleri, size faydasını ve fiyatlarını tek sayfada görün.
            </p>
          </div>

          <Overview className="hidden lg:block" />
        </section>

        {/* SEKTÖR SEÇ */}
        <section id="sektor-sec" className="mt-10 scroll-mt-6 sm:mt-24" aria-labelledby="sektor-baslik">
          <p className="text-[11px] font-semibold uppercase tracking-[.22em] text-violet-400">Başlayalım</p>
          <h2 id="sektor-baslik" className="kart-silver mt-2.5 text-[26px] font-semibold tracking-[-0.02em] sm:text-[34px]">
            Sektörünüzü seçin
          </h2>
          <div className="mt-7 grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-4">
            {KART_SECTORS.map((s) => (
              <Link
                key={s.slug}
                href={`/kart/${s.slug}`}
                className="kart-card group relative flex min-h-[132px] flex-col rounded-[22px] p-4 active:scale-[.98] sm:min-h-[168px] sm:p-5"
              >
                <span className="flex items-start justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500/25 to-violet-500/5 ring-1 ring-inset ring-violet-400/25 sm:h-11 sm:w-11">
                    <SectorIcon icon={s.icon} className="h-5 w-5 text-violet-200" />
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-zinc-600 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-violet-300" aria-hidden />
                </span>
                <span className="mt-auto pt-4">
                  <span className="block text-[15px] font-semibold leading-tight text-white sm:text-[17px]">{s.short}</span>
                  <span className="mt-1 block text-[12px] leading-snug text-zinc-500 sm:text-[13px]">{s.hint}</span>
                </span>
              </Link>
            ))}
          </div>
        </section>

        <section className="mt-6 grid grid-cols-3 gap-2 sm:gap-3">
          {TRUST.map(({ icon: I, title, desc }) => (
            <div key={title} className="rounded-2xl border border-white/[.07] bg-white/[.02] p-3 text-center sm:flex sm:items-center sm:gap-3 sm:p-4 sm:text-left">
              <I className="mx-auto h-5 w-5 shrink-0 text-violet-400 sm:mx-0" aria-hidden />
              <span>
                <span className="mt-2 block text-[13px] font-semibold leading-tight sm:mt-0 sm:text-[14px]">{title}</span>
                <span className="mt-1 block text-[11px] leading-snug text-zinc-500 sm:mt-0.5 sm:text-[12.5px]">{desc}</span>
              </span>
            </div>
          ))}
        </section>

        <div className="mt-10 lg:hidden">
          <Overview />
        </div>

        <div className="mx-auto max-w-xl">
          <KartFounder />
        </div>

        <KartFooter />
      </div>
      <KartCta waHref={kartWaLink()} label="WhatsApp'tan yazın" />
    </main>
  );
}
