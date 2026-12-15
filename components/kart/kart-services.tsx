"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Check, Plus, X } from "lucide-react";
import { track } from "@/components/analytics/google-analytics";
import { ServiceIcon } from "@/components/kart/kart-ui";
import type { KartPackage, ResolvedService } from "@/lib/kart";

type Props = {
  services: (ResolvedService & { waHref: string })[];
  packages: (KartPackage & { waHref: string })[];
  sectorShort: string;
  sektor: string;
  maintenance: string;
};

/**
 * Hizmet kartları. Paketli hizmette (web) "Paketleri incele" -> paket paneli açılır:
 * telefonda alttan açılan sayfa, masaüstünde ortada pencere.
 * Panel JavaScript'e bağımlı DEĞİL: düz #paketler bağlantısı + CSS :target. Yavaş internette sayfa
 * yüklenmeden dokunulsa bile açılır; telefonun "geri" tuşu kapatır. JS gelince Esc ve kaydırma kilidi eklenir.
 */
const CLOSE = "#hizmet-web";
export default function KartServices({ services, packages, sectorShort, sektor, maintenance }: Props) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const sync = () => setOpen(window.location.hash === "#paketler");
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);
  // Tek sayıda kart varsa ilk (öne çıkan) kart masaüstünde iki sütun kaplar; son kart yalnız kalmaz.
  const wide = services.length % 2 === 1;

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") window.location.hash = CLOSE;
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <div className="grid gap-3 md:grid-cols-2">
        {services.map((sv, i) => (
          <article
            key={sv.id}
            id={`hizmet-${sv.id}`}
            className={`kart-card group relative flex scroll-mt-24 flex-col rounded-[22px] p-5 sm:p-6 ${sv.tag ? "kart-card-featured" : ""} ${i === 0 && wide ? "md:col-span-2" : ""}`}
          >
            <div className="flex items-start justify-between gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500/25 to-violet-500/5 ring-1 ring-inset ring-violet-400/25">
                <ServiceIcon id={sv.id} className="h-5 w-5 text-violet-300" />
              </span>
              {sv.tag && (
                <span className="rounded-full bg-violet-500/15 px-2.5 py-1 text-[11px] font-semibold text-violet-200 ring-1 ring-inset ring-violet-400/30">
                  {sv.tag}
                </span>
              )}
            </div>

            <h3 className="mt-4 text-[19px] font-semibold tracking-[-0.01em] text-white">{sv.name}</h3>
            <p className="mt-1.5 text-[14.5px] leading-relaxed text-zinc-400">{sv.desc}</p>

            <ul className="mt-4 space-y-2">
              {sv.benefits.map((b) => (
                <li key={b} className="flex gap-2.5 text-[14px] leading-snug text-zinc-200">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-violet-400" aria-hidden strokeWidth={2.5} />
                  {b}
                </li>
              ))}
            </ul>

            {/* fiyat + aksiyon */}
            <div className="mt-auto pt-5">
              <div className="flex flex-wrap items-end justify-between gap-3 border-t border-white/[.07] pt-4">
                <div>
                  {sv.price.kind === "fixed" && (
                    <>
                      <p className="text-[24px] font-semibold leading-none tracking-[-0.02em] text-white">{sv.price.amount}</p>
                      <p className="mt-1.5 text-xs text-zinc-500">{sv.price.unit}</p>
                    </>
                  )}
                  {sv.price.kind === "packages" && (
                    <>
                      <p className="text-xs text-zinc-500">Paketler</p>
                      <p className="mt-1 text-[24px] font-semibold leading-none tracking-[-0.02em] text-white">
                        {sv.price.from}
                        <span className="text-sm font-medium text-zinc-400">&apos;den</span>
                      </p>
                    </>
                  )}
                  {sv.price.kind === "quote" && (
                    <>
                      <p className="text-[20px] font-semibold leading-none text-white">{sv.price.label}</p>
                      <p className="mt-1.5 text-xs text-zinc-500">İhtiyacınıza göre</p>
                    </>
                  )}
                </div>

                {sv.price.kind === "packages" ? (
                  <a
                    href="#paketler"
                    onClick={() => track("kart_paketler", { sektor })}
                    className="inline-flex min-h-[46px] items-center gap-1.5 rounded-xl bg-white px-4 text-[14.5px] font-semibold text-zinc-900 transition hover:bg-violet-100 active:scale-[.98]"
                  >
                    Paketleri incele
                    <ArrowUpRight className="h-4 w-4" aria-hidden />
                  </a>
                ) : (
                  <a
                    href={sv.waHref}
                    target="_blank"
                    rel="noopener"
                    onClick={() => track("kart_hizmet", { sektor, hizmet: sv.id })}
                    className="inline-flex min-h-[46px] items-center gap-1.5 rounded-xl border border-white/15 bg-white/[.04] px-4 text-[14.5px] font-semibold text-white transition hover:border-violet-400/60 hover:bg-violet-500/10 active:scale-[.98]"
                  >
                    {sv.price.kind === "quote" ? "Bilgi al" : "Bunu istiyorum"}
                    <ArrowUpRight className="h-4 w-4 text-violet-300" aria-hidden />
                  </a>
                )}
              </div>
              {sv.footnote && <p className="mt-3 text-xs leading-snug text-zinc-500">{sv.footnote}</p>}
            </div>
          </article>
        ))}
      </div>

      {/* Paket paneli */}
      {/* Her zaman DOM'da; görünürlüğü CSS :target belirler (.kart-pk). */}
      <div
        id="paketler"
        className="kart-pk fixed inset-0 z-[110] items-end justify-center md:items-center md:p-6"
        role="dialog"
        aria-modal="true"
        aria-labelledby="paket-baslik"
        data-open={open ? "" : undefined}
      >
          <a href={CLOSE} aria-label="Kapat" tabIndex={-1} className="kart-fade absolute inset-0 cursor-default bg-black/70 backdrop-blur-sm" />
          <div className="kart-sheet relative flex max-h-[92dvh] w-full flex-col overflow-hidden rounded-t-[28px] border border-white/10 bg-[#0e0d12] shadow-[0_-20px_80px_-20px_rgba(124,58,237,.45)] md:max-w-5xl md:rounded-[28px]">
            <div className="flex items-start justify-between gap-4 border-b border-white/[.07] px-5 pb-4 pt-3 md:px-8 md:pt-6">
              <div>
                <span className="mx-auto mb-3 block h-1 w-10 rounded-full bg-white/20 md:hidden" aria-hidden />
                <p className="text-[11px] font-semibold uppercase tracking-[.22em] text-violet-400">Web sitesi</p>
                <h2 id="paket-baslik" className="mt-1.5 text-[22px] font-semibold tracking-[-0.02em] text-white md:text-[28px]">
                  Paketler
                </h2>
              </div>
              <a
                href={CLOSE}
                aria-label="Paketleri kapat"
                className="mt-4 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 text-zinc-300 transition hover:bg-white/5 md:mt-0"
              >
                <X className="h-5 w-5" aria-hidden />
              </a>
            </div>

            <div className="overflow-y-auto overscroll-contain px-5 pb-[calc(24px+env(safe-area-inset-bottom))] pt-6 md:px-8 md:pb-8">
              <div className="grid gap-4 md:grid-cols-3">
                {packages.map((p) => (
                  <div
                    key={p.id}
                    className={`relative flex flex-col rounded-[22px] p-5 ${
                      p.featured
                        ? "border border-violet-500/70 bg-gradient-to-b from-violet-600/[.16] to-violet-600/[.03] shadow-[0_0_60px_-20px_rgba(139,92,246,.7)]"
                        : "border border-white/10 bg-white/[.03]"
                    }`}
                  >
                    {p.featured && (
                      <span className="absolute -top-3 left-5 rounded-full bg-violet-600 px-3 py-1 text-[11px] font-semibold text-white">
                        {sectorShort} için önerilen
                      </span>
                    )}
                    <p className="text-[17px] font-semibold text-white">{p.name}</p>
                    <p className="mt-1 text-[13px] leading-snug text-zinc-400">{p.forWho}</p>
                    <p className="mt-4 text-[32px] font-semibold leading-none tracking-[-0.03em] text-white">{p.price}</p>
                    <p className="mt-1.5 text-xs text-zinc-500">tek seferlik · KDV hariç</p>
                    <ul className="mt-5 space-y-2.5">
                      {p.items.map((it, i) => {
                        const inherit = i === 0 && p.id !== "baslangic";
                        return (
                          <li key={it} className={`flex gap-2.5 text-[13.5px] leading-snug ${inherit ? "text-zinc-400" : "text-zinc-200"}`}>
                            {inherit ? (
                              <Plus className="mt-0.5 h-4 w-4 shrink-0 text-zinc-500" aria-hidden />
                            ) : (
                              <Check className="mt-0.5 h-4 w-4 shrink-0 text-violet-400" aria-hidden strokeWidth={2.5} />
                            )}
                            {it}
                          </li>
                        );
                      })}
                    </ul>
                    <a
                      href={p.waHref}
                      target="_blank"
                      rel="noopener"
                      onClick={() => track("kart_paket_sec", { sektor, paket: p.id })}
                      className={`mt-6 inline-flex min-h-[48px] items-center justify-center gap-1.5 rounded-xl px-4 text-[14.5px] font-semibold transition active:scale-[.98] ${
                        p.featured ? "bg-violet-600 text-white hover:bg-violet-500" : "border border-white/15 text-white hover:bg-white/5"
                      }`}
                    >
                      {p.name} ile başla
                      <ArrowUpRight className="h-4 w-4" aria-hidden />
                    </a>
                  </div>
                ))}
              </div>
              <div className="mt-5 rounded-2xl border border-white/10 bg-white/[.03] p-4 text-[13.5px] leading-relaxed text-zinc-300">
                <span className="font-semibold text-white">Aylık bakım 1.000 ₺/ay.</span> {maintenance}
                <span className="mt-1 block text-zinc-500">Her pakette önce ücretsiz taslak: beğenmezseniz ücret yok. Ödeme %50 başta, %50 teslimde.</span>
              </div>
            </div>
          </div>
      </div>
    </>
  );
}
