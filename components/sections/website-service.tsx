import Link from "next/link";
import { ArrowRight, CalendarCheck, Gauge, KeyRound } from "lucide-react";

/** Ana sayfa: web sitesi kurulum hizmeti tanıtımı -> /kart akışı. */
const POINTS = [
  { icon: CalendarCheck, title: "Randevu ve teklif formu", desc: "Talepler anında size düşer; sitedeki form ile AI asistan birlikte çalışır." },
  { icon: Gauge, title: "Telefonda hızlı, size özel", desc: "Şablon değil; fotoğraflarınız, hizmetleriniz ve markanızla kurulur." },
  { icon: KeyRound, title: "3–5 iş gününde, sizin adınıza", desc: "Alan adı ve site sizindir. Önce ücretsiz taslağı görürsünüz." },
];

export default function WebsiteService() {
  return (
    <section id="web-sitesi" className="relative py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-[color:var(--color-border)] bg-[color:var(--color-surface)] p-7 md:p-12">
          <div aria-hidden className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full bg-violet-600/25 blur-[100px]" />
          <div className="relative grid gap-10 md:grid-cols-[1.1fr_1fr] md:items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[.2em] text-brand-soft">Yeni · Web sitesi kurulumu</p>
              <h2 className="mt-3 text-3xl md:text-[42px] font-bold leading-[1.08] tracking-tight">
                AI asistan telefonu karşılar, <span className="text-brand-soft">siteniz müşteriyi getirir.</span>
              </h2>
              <p className="mt-4 text-[color:var(--color-fg-muted)] leading-relaxed">
                Güzellik salonundan nakliyata, kombi servisinden diş kliniğine: sektörünüze özel, randevu ya da teklif formu olan bir web sitesi.
                Paketler 9.900 ₺&apos;den başlar.
              </p>
              <Link
                href="/kart"
                className="mt-7 inline-flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-3.5 font-semibold text-white shadow-[0_0_40px_-10px_rgba(139,92,246,.8)] transition hover:bg-violet-500"
              >
                Sektörünüzü seçin, paketleri görün
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
            <ul className="space-y-3">
              {POINTS.map(({ icon: I, title, desc }) => (
                <li key={title} className="flex gap-4 rounded-2xl border border-[color:var(--color-border)] bg-black/20 p-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-500/15 ring-1 ring-violet-500/30">
                    <I className="h-5 w-5 text-brand-soft" aria-hidden />
                  </span>
                  <span>
                    <span className="block font-semibold">{title}</span>
                    <span className="mt-0.5 block text-sm leading-snug text-[color:var(--color-fg-muted)]">{desc}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
