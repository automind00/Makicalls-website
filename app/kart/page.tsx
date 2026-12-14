import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight, Clock, Gift, KeyRound } from "lucide-react";
import KartCta from "@/components/kart/kart-cta";
import { KartLogo, SectorIcon } from "@/components/kart/kart-ui";
import { KART_SECTORS, kartWaLink } from "@/lib/kart";

export const metadata: Metadata = {
  title: "İşletmenize web sitesi",
  description: "Sektörünüzü seçin: size özel web sitesi, randevu/teklif formu ve Google profili. Ücretsiz taslak, 3–5 iş gününde yayında.",
  alternates: { canonical: "https://makicallsai.com/kart" },
  robots: { index: false, follow: true }, // kartvizit QR sayfası; aramada ana siteyle yarışmasın
};

const TRUST = [
  { icon: Gift, title: "Ücretsiz taslak", desc: "Beğenmezseniz ücret yok" },
  { icon: Clock, title: "3–5 iş günü", desc: "Kendi alan adınızla" },
  { icon: KeyRound, title: "Site sizin", desc: "Alan adı sizin adınıza" },
];

export default function KartPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#0a0a0b] pb-28 text-white">
      <div aria-hidden className="pointer-events-none absolute -top-40 left-1/2 h-[420px] w-[620px] -translate-x-1/2 rounded-full bg-violet-600/25 blur-[120px]" />
      <div className="relative mx-auto max-w-xl px-5">
        <header className="flex items-center justify-between pt-6">
          <KartLogo className="text-[26px]" />
          <span className="text-xs text-zinc-400">Gaziantep</span>
        </header>

        <section className="pt-12 pb-8">
          <p className="text-xs font-semibold uppercase tracking-[.2em] text-violet-400">Web sitesi · Google · Randevu</p>
          <h1 className="mt-3 text-[34px] font-bold leading-[1.08] tracking-tight sm:text-[42px]">
            İşletmeniz uyurken de <span className="text-violet-400">müşteri</span> karşılasın.
          </h1>
          <p className="mt-4 text-[16px] leading-relaxed text-zinc-300">
            Size özel web sitesi, randevu ya da teklif formu ve düzgün bir Google profili. Önce ücretsiz taslağı görün, sonra karar verin.
          </p>
        </section>

        <section aria-labelledby="sektor-sec">
          <h2 id="sektor-sec" className="mb-3 text-sm font-semibold text-zinc-200">
            Sektörünüzü seçin
          </h2>
          <div className="grid grid-cols-2 gap-2.5">
            {KART_SECTORS.map((s) => (
              <Link
                key={s.slug}
                href={`/kart/${s.slug}`}
                className="group relative flex min-h-[104px] flex-col justify-between rounded-2xl border border-white/10 bg-white/[.035] p-4 transition hover:border-violet-500/60 hover:bg-violet-500/[.08] active:scale-[.98]"
              >
                <SectorIcon icon={s.icon} className="h-6 w-6 text-violet-400" />
                <span className="flex items-end justify-between gap-2">
                  <span className="text-[15px] font-semibold leading-tight">{s.short}</span>
                  <ChevronRight className="h-4 w-4 shrink-0 text-zinc-500 transition group-hover:translate-x-0.5 group-hover:text-violet-400" aria-hidden />
                </span>
              </Link>
            ))}
          </div>
        </section>

        <section className="mt-8 grid grid-cols-3 gap-2">
          {TRUST.map(({ icon: I, title, desc }) => (
            <div key={title} className="rounded-2xl border border-white/10 bg-white/[.03] p-3 text-center">
              <I className="mx-auto h-5 w-5 text-violet-400" aria-hidden />
              <p className="mt-2 text-[13px] font-semibold leading-tight">{title}</p>
              <p className="mt-1 text-[11px] leading-snug text-zinc-400">{desc}</p>
            </div>
          ))}
        </section>

        <section className="mt-8 flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[.03] p-4">
          <Image
            src="/kurucu-ekrem-hindioglu.png"
            alt="Ekrem Hindioğlu"
            width={64}
            height={64}
            className="h-16 w-16 shrink-0 rounded-full object-cover ring-2 ring-violet-500/40"
          />
          <div>
            <p className="font-semibold">Ekrem Hindioğlu</p>
            <p className="text-sm text-zinc-400">Kurucu · MakiCalls</p>
            <p className="mt-1 text-sm leading-snug text-zinc-300">Gaziantep&apos;te işletmelerle yüz yüze çalışıyorum. Sorunuz olursa doğrudan bana yazın.</p>
          </div>
        </section>

        <footer className="mt-10 flex flex-wrap gap-x-4 gap-y-1 text-xs text-zinc-500">
          <Link href="/" className="hover:text-zinc-300">AI sesli asistan</Link>
          <Link href="/kvkk" className="hover:text-zinc-300">KVKK</Link>
          <Link href="/gizlilik" className="hover:text-zinc-300">Gizlilik</Link>
        </footer>
      </div>
      <KartCta waHref={kartWaLink()} />
    </main>
  );
}
