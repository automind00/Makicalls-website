import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowDown, ArrowLeft, ArrowRight, Plus } from "lucide-react";
import KartCta from "@/components/kart/kart-cta";
import KartMockup from "@/components/kart/kart-mockup";
import KartServices from "@/components/kart/kart-services";
import { KartFounderSign } from "@/components/kart/kart-founder";
import { KartFooter, KartHeading, KartLogo, SectorIcon, ServiceIcon } from "@/components/kart/kart-ui";
import {
  KART_BY_SLUG,
  KART_FAQ,
  KART_MAINTENANCE,
  KART_SECTORS,
  KART_SERVICES,
  KART_STEPS,
  kartPackages,
  kartWaLink,
  kartWaServiceLink,
  resolveService,
} from "@/lib/kart";

interface Params {
  sektor: string;
}

// Bilinmeyen sektör (ör. eski /kart/dis) ana sitenin 404'üne değil, sektör seçimine gider.
export const dynamicParams = true;

export function generateStaticParams(): Params[] {
  return KART_SECTORS.map((s) => ({ sektor: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { sektor } = await params;
  const s = KART_BY_SLUG[sektor];
  if (!s) return {};
  return {
    title: `${s.name} için dijital çözümler`,
    description: s.lead,
    alternates: { canonical: `https://makicallsai.com/kart/${s.slug}` },
    robots: { index: false, follow: false },
  };
}

export default async function KartSectorPage({ params }: { params: Promise<Params> }) {
  const { sektor } = await params;
  const s = KART_BY_SLUG[sektor];
  if (!s) redirect(sektor === "dis" ? "/kart/klinik" : "/kart");

  const services = s.services.map((sv) => {
    const r = resolveService(sv);
    return { ...r, waHref: kartWaServiceLink(s, r.name) };
  });
  const packages = kartPackages(s).map((p) => ({ ...p, waHref: kartWaServiceLink(s, "Web sitesi", p.name) }));
  const others = KART_SECTORS.filter((x) => x.slug !== s.slug);

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#09090b] pb-32 text-white">
      {/* arka plan */}
      <div aria-hidden className="kart-grid-bg pointer-events-none absolute inset-x-0 top-0 h-[640px]" />
      <div aria-hidden className="pointer-events-none absolute -top-48 left-1/2 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-violet-600/20 blur-[140px]" />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <header className="flex items-center justify-between pt-5 sm:pt-7">
          <Link
            href="/kart"
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-white/10 bg-white/[.03] px-3.5 text-sm text-zinc-300 transition hover:border-white/20 hover:bg-white/[.06]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden />
            Sektörler
          </Link>
          <KartLogo className="text-[22px] sm:text-[24px]" />
        </header>

        {/* HERO */}
        <section className="grid items-center gap-10 pt-10 sm:pt-14 lg:grid-cols-[1.15fr_.85fr] lg:gap-16 lg:pt-20">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-violet-400/25 bg-violet-500/10 py-1.5 pl-1.5 pr-3.5 text-[13px] font-medium text-violet-200">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-violet-500/25">
                <SectorIcon icon={s.icon} className="h-3.5 w-3.5 text-violet-200" />
              </span>
              {s.name}
            </span>
            <h1 className="kart-silver mt-5 text-[34px] font-semibold leading-[1.06] tracking-[-0.03em] sm:text-[48px] lg:text-[56px]">
              {s.headline}
            </h1>
            <p className="mt-5 max-w-xl text-[16px] leading-relaxed text-zinc-400 sm:text-[17px]">{s.lead}</p>
            <div className="mt-7 flex flex-wrap gap-2.5">
              <a
                href="#hizmetler"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-white px-5 text-[15px] font-semibold text-zinc-900 transition hover:bg-violet-100"
              >
                Çözümleri ve fiyatları gör
                <ArrowDown className="h-4 w-4" aria-hidden />
              </a>
            </div>
            {/* hizmet şeridi */}
            <ul className="mt-8 flex flex-wrap gap-2" aria-label="Bu sektör için hizmetler">
              {s.services.map((sv) => (
                <li key={sv.id}>
                  <a
                    href={`#hizmet-${sv.id}`}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/[.08] bg-white/[.03] px-3 py-1.5 text-[12.5px] text-zinc-300 transition hover:border-violet-400/40 hover:text-white"
                  >
                    <ServiceIcon id={sv.id} className="h-3.5 w-3.5 text-violet-300" />
                    {sv.name ?? KART_SERVICES[sv.id].name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <KartMockup s={s} className="lg:justify-self-end" />
        </section>

        {/* ACI NOKTALARI */}
        <section className="mt-20 sm:mt-28" aria-labelledby="sorunlar">
          <KartHeading id="sorunlar" eyebrow="Sahada gördüklerimiz" title={`${s.short} işletmelerinin en sık yaşadığı 3 sorun`} />
          <ol className="mt-8 grid gap-3 md:grid-cols-3">
            {s.pains.map((p, i) => (
              <li key={p.title} className="kart-card flex flex-col rounded-[22px] p-5 sm:p-6">
                <span className="kart-violet text-[34px] font-semibold leading-none tracking-[-0.04em]">0{i + 1}</span>
                <h3 className="mt-4 text-[17px] font-semibold leading-snug text-white">{p.title}</h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-zinc-400">{p.desc}</p>
                {p.note && (
                  <p className="mt-4 rounded-xl border border-white/[.07] bg-black/20 px-3 py-2.5 text-[12.5px] leading-snug text-zinc-400">
                    <span className="font-semibold text-zinc-200">Saha notu: </span>
                    {p.note}
                  </p>
                )}
                <a
                  href={`#hizmet-${p.fix}`}
                  className="mt-auto inline-flex items-center gap-1.5 pt-5 text-[13.5px] font-semibold text-violet-300 transition hover:text-violet-200"
                >
                  Çözüm: {resolveService(s.services.find((x) => x.id === p.fix) ?? { id: p.fix }).name}
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                </a>
              </li>
            ))}
          </ol>
        </section>

        {/* HİZMETLER */}
        <section id="hizmetler" className="mt-20 scroll-mt-6 sm:mt-28" aria-labelledby="hizmet-baslik">
          <KartHeading
            id="hizmet-baslik"
            eyebrow="Sizin için yapabileceklerimiz"
            title="Hizmetler, faydaları ve fiyatları"
            sub="İhtiyacınız olanı tek tek seçebilirsiniz. Web sitesi paketlerinde bazı hizmetler zaten dahil."
          />
          <div className="mt-8">
            <KartServices services={services} packages={packages} sectorShort={s.short} sektor={s.slug} maintenance={KART_MAINTENANCE} />
          </div>
        </section>

        {/* SÜREÇ + SSS */}
        <section className="mt-20 grid gap-14 sm:mt-28 lg:grid-cols-2 lg:gap-16">
          <div>
            <KartHeading eyebrow="Süreç" title="Nasıl çalışıyoruz?" />
            <ol className="mt-8 space-y-3">
              {KART_STEPS.map((st, i) => (
                <li key={st.title} className="kart-card flex gap-4 rounded-[20px] p-4 sm:p-5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-violet-600 text-sm font-semibold">{i + 1}</span>
                  <span>
                    <span className="block font-semibold text-white">{st.title}</span>
                    <span className="mt-1 block text-[14px] leading-snug text-zinc-400">{st.desc}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <KartHeading eyebrow="Sorular" title="Sık sorulanlar" />
            <div className="kart-card mt-8 divide-y divide-white/[.07] rounded-[20px]">
              {KART_FAQ.map((f) => (
                <details key={f.q} className="group px-5 py-4 [&_summary::-webkit-details-marker]:hidden">
                  <summary className="flex min-h-[28px] cursor-pointer list-none items-center justify-between gap-3 text-[15px] font-semibold text-white">
                    {f.q}
                    <Plus className="h-4 w-4 shrink-0 text-violet-400 transition group-open:rotate-45" aria-hidden />
                  </summary>
                  <p className="mt-2 text-[14px] leading-relaxed text-zinc-400">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-xl">
          <KartFounderSign />
        </div>

        {/* diğer sektörler */}
        <nav className="mt-16" aria-label="Diğer sektörler">
          <p className="text-[11px] font-semibold uppercase tracking-[.22em] text-zinc-500">Diğer sektörler</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {others.map((o) => (
              <li key={o.slug}>
                <Link
                  href={`/kart/${o.slug}`}
                  className="inline-flex items-center gap-2 rounded-full border border-white/[.08] bg-white/[.03] px-3.5 py-2 text-[13px] text-zinc-300 transition hover:border-violet-400/40 hover:text-white"
                >
                  <SectorIcon icon={o.icon} className="h-3.5 w-3.5 text-violet-300" />
                  {o.short}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <KartFooter />
      </div>
      <KartCta waHref={kartWaLink(s)} sektor={s.slug} />
    </main>
  );
}
