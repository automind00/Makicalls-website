import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Check, PhoneCall, Plus } from "lucide-react";
import KartCta from "@/components/kart/kart-cta";
import KartMockup from "@/components/kart/kart-mockup";
import { KartLogo, SectorIcon } from "@/components/kart/kart-ui";
import { KART_BY_SLUG, KART_FAQ, KART_SECTORS, KART_STEPS, kartPackages, kartWaLink } from "@/lib/kart";

interface Params {
  sektor: string;
}

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return KART_SECTORS.map((s) => ({ sektor: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { sektor } = await params;
  const s = KART_BY_SLUG[sektor];
  if (!s) return {};
  return {
    title: `${s.name} için web sitesi`,
    description: `${s.fix} Ücretsiz taslak, 3–5 iş gününde yayında.`,
    alternates: { canonical: `https://makicallsai.com/kart/${s.slug}` },
    robots: { index: false, follow: true },
  };
}

function Section({ eyebrow, title, children }: { eyebrow: string; title: string; children: React.ReactNode }) {
  return (
    <section className="mt-12">
      <p className="text-xs font-semibold uppercase tracking-[.2em] text-violet-400">{eyebrow}</p>
      <h2 className="mt-2 text-[24px] font-bold leading-tight tracking-tight">{title}</h2>
      <div className="mt-5">{children}</div>
    </section>
  );
}

export default async function KartSectorPage({ params }: { params: Promise<Params> }) {
  const { sektor } = await params;
  const s = KART_BY_SLUG[sektor];
  if (!s) notFound();
  const packages = kartPackages(s);
  const wa = kartWaLink(s);

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#0a0a0b] pb-28 text-white">
      <div aria-hidden className="pointer-events-none absolute -top-40 left-1/2 h-[420px] w-[620px] -translate-x-1/2 rounded-full bg-violet-600/20 blur-[120px]" />
      <div className="relative mx-auto max-w-xl px-5">
        <header className="flex items-center justify-between pt-6">
          <Link href="/kart" className="inline-flex items-center gap-1.5 rounded-full border border-white/10 px-3 py-1.5 text-sm text-zinc-300 transition hover:bg-white/5">
            <ArrowLeft className="h-4 w-4" aria-hidden />
            Sektörler
          </Link>
          <KartLogo className="text-[22px]" />
        </header>

        {/* Sorun -> çözüm */}
        <section className="pt-10">
          <div className="flex items-center gap-3">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-500/15 ring-1 ring-violet-500/30">
              <SectorIcon icon={s.icon} className="h-6 w-6 text-violet-300" />
            </span>
            <p className="text-sm font-semibold text-zinc-300">{s.name}</p>
          </div>
          <h1 className="mt-5 text-[30px] font-bold leading-[1.12] tracking-tight sm:text-[36px]">{s.pain}</h1>
          <p className="mt-4 text-[16px] leading-relaxed text-zinc-300">{s.fix}</p>
          <a href="#paketler" className="mt-5 inline-flex text-sm font-semibold text-violet-400 hover:text-violet-300">
            Fiyatları gör ↓
          </a>
        </section>

        <KartMockup s={s} />

        <Section eyebrow="Sitenizde" title="Neler olacak?">
          <ul className="space-y-2.5">
            {s.features.map((f) => (
              <li key={f.title} className="flex gap-3 rounded-2xl border border-white/10 bg-white/[.03] p-4">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-violet-500/20">
                  <Check className="h-3.5 w-3.5 text-violet-300" aria-hidden strokeWidth={3} />
                </span>
                <span>
                  <span className="block font-semibold">{f.title}</span>
                  <span className="mt-0.5 block text-sm leading-snug text-zinc-400">{f.desc}</span>
                </span>
              </li>
            ))}
          </ul>
        </Section>

        <Section eyebrow="Size faydası" title="Ne değişecek?">
          <div className="grid gap-2.5">
            {s.benefits.map((b, i) => (
              <div key={b.title} className="rounded-2xl bg-gradient-to-br from-violet-500/15 to-transparent p-[1px]">
                <div className="rounded-2xl bg-[#0f0f12] p-4">
                  <span className="text-xs font-semibold text-violet-400">0{i + 1}</span>
                  <p className="mt-1 font-semibold">{b.title}</p>
                  <p className="mt-1 text-sm leading-snug text-zinc-400">{b.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </Section>

        <div id="paketler" className="scroll-mt-6" />
        <Section eyebrow="Fiyatlar" title="Paketler">
          <div className="space-y-3">
            {packages.map((p) => (
              <div
                key={p.id}
                className={`relative rounded-2xl border p-5 ${
                  p.featured ? "border-violet-500/70 bg-violet-500/[.07] shadow-[0_0_60px_-20px_rgba(139,92,246,.7)]" : "border-white/10 bg-white/[.03]"
                }`}
              >
                {p.featured && (
                  <span className="absolute -top-2.5 left-5 rounded-full bg-violet-600 px-2.5 py-0.5 text-[11px] font-semibold">
                    {s.short} için önerilen
                  </span>
                )}
                <div className="flex items-baseline justify-between gap-3">
                  <p className="text-lg font-bold">{p.name}</p>
                  <p className="text-2xl font-bold tracking-tight">{p.price}</p>
                </div>
                <p className="mt-1 text-sm text-zinc-400">{p.forWho}</p>
                <ul className="mt-4 space-y-2">
                  {p.items.map((it, i) => (
                    <li key={it} className={`flex gap-2.5 text-sm leading-snug ${i === 0 && p.id !== "baslangic" ? "text-zinc-400" : "text-zinc-200"}`}>
                      {i === 0 && p.id !== "baslangic" ? (
                        <Plus className="mt-0.5 h-4 w-4 shrink-0 text-zinc-500" aria-hidden />
                      ) : (
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-violet-400" aria-hidden strokeWidth={2.5} />
                      )}
                      {it}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="mt-4 rounded-2xl border border-white/10 bg-white/[.03] p-4 text-sm leading-relaxed text-zinc-300">
            <span className="font-semibold text-white">Aylık bakım: 1.000 ₺/ay.</span> Fiyat, fotoğraf ve metin değişiklikleri, yedekleme, alan adı yenileme takibi. Fiyatlara KDV dahil değildir.
          </p>
        </Section>

        <Section eyebrow="Süreç" title="Nasıl çalışıyoruz?">
          <ol className="relative space-y-5 border-l border-violet-500/30 pl-6">
            {KART_STEPS.map((st, i) => (
              <li key={st.title} className="relative">
                <span className="absolute -left-[37px] flex h-6 w-6 items-center justify-center rounded-full bg-violet-600 text-xs font-bold">{i + 1}</span>
                <p className="font-semibold">{st.title}</p>
                <p className="mt-0.5 text-sm leading-snug text-zinc-400">{st.desc}</p>
              </li>
            ))}
          </ol>
        </Section>

        <Section eyebrow="Sorular" title="Sık sorulanlar">
          <div className="divide-y divide-white/10 rounded-2xl border border-white/10 bg-white/[.03]">
            {KART_FAQ.map((f) => (
              <details key={f.q} className="group p-4 [&_summary::-webkit-details-marker]:hidden">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-semibold">
                  {f.q}
                  <Plus className="h-4 w-4 shrink-0 text-violet-400 transition group-open:rotate-45" aria-hidden />
                </summary>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">{f.a}</p>
              </details>
            ))}
          </div>
        </Section>

        <section className="mt-12 rounded-2xl border border-violet-500/30 bg-gradient-to-br from-violet-600/20 to-transparent p-5">
          <PhoneCall className="h-6 w-6 text-violet-300" aria-hidden />
          <p className="mt-3 font-semibold">Telefonlara yetişemiyor musunuz?</p>
          <p className="mt-1 text-sm leading-snug text-zinc-300">
            MakiCalls AI sesli asistan, siz meşgulken gelen aramaları 7/24 Türkçe karşılar, bilgi verir, randevu alır.
          </p>
          <Link href="/" className="mt-3 inline-flex text-sm font-semibold text-violet-300 hover:text-violet-200">
            AI asistanı incele →
          </Link>
        </section>

        <section className="mt-12 text-center">
          <p className="text-[22px] font-bold leading-tight">Önce taslağı görün.</p>
          <p className="mt-2 text-sm text-zinc-400">İşletmenizin adını yazmanız yeterli; beğenmezseniz hiçbir ücret yok.</p>
        </section>

        <footer className="mt-10 flex flex-wrap gap-x-4 gap-y-1 text-xs text-zinc-500">
          <Link href="/kart" className="hover:text-zinc-300">Diğer sektörler</Link>
          <Link href="/kvkk" className="hover:text-zinc-300">KVKK</Link>
          <Link href="/gizlilik" className="hover:text-zinc-300">Gizlilik</Link>
        </footer>
      </div>
      <KartCta waHref={wa} sektor={s.slug} />
    </main>
  );
}
