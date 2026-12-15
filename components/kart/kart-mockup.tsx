import type { KartSector } from "@/lib/kart";

/** Sektöre özel örnek site görünümü (telefon çerçevesi). Kurgu işletme adıyla, "Örnek görünüm" etiketli. */
export default function KartMockup({ s, className = "mt-10" }: { s: KartSector; className?: string }) {
  const m = s.mock;
  return (
    <figure className={className} aria-label={`${s.name} için örnek site görünümü`}>
      <div className="relative mx-auto w-[260px]">
        <div aria-hidden className="absolute -inset-10 rounded-full bg-violet-600/25 blur-3xl" />
        <div className="relative rounded-[38px] border border-white/15 bg-zinc-900 p-2.5 shadow-[0_30px_80px_-20px_rgba(0,0,0,.9)]">
          <div className="overflow-hidden rounded-[30px] bg-[#f6f3ee] text-zinc-900">
            {/* çentik */}
            <div className="flex justify-center pt-2">
              <span className="h-[18px] w-[86px] rounded-full bg-zinc-900" />
            </div>
            {/* site üst bar */}
            <div className="flex items-center justify-between px-4 pt-3">
              <span className="text-[12px] font-bold tracking-tight">{m.brand}</span>
              <span className="flex flex-col gap-[3px]" aria-hidden>
                <span className="h-[2px] w-3 rounded bg-zinc-900" />
                <span className="h-[2px] w-3 rounded bg-zinc-900" />
              </span>
            </div>
            {/* hero */}
            <div className="px-4 pt-5">
              <p className="text-[20px] font-extrabold leading-[1.05] tracking-tight">{m.headline}</p>
              <div className="mt-3 flex gap-1.5">
                <span className="rounded-full bg-zinc-900 px-2.5 py-1 text-[9px] font-semibold text-white">Hemen ara</span>
                <span className="rounded-full border border-zinc-900 px-2.5 py-1 text-[9px] font-semibold">WhatsApp</span>
              </div>
              <p className="mt-3 text-[9px] text-zinc-500">
                <span className="text-amber-500">★★★★★</span> Google yorumlarınız burada
              </p>
            </div>
            {/* form kartı */}
            <div className="mx-3 mt-4 mb-4 rounded-2xl bg-white p-3 shadow-[0_8px_24px_-10px_rgba(0,0,0,.25)]">
              <p className="text-[12px] font-extrabold uppercase tracking-tight">{m.form}</p>
              <div className="mt-2 space-y-1.5">
                {m.fields.map((f) => (
                  <div key={f} className="rounded-lg bg-[#f1eee8] px-2.5 py-2 text-[10px] text-zinc-600">
                    {f}
                  </div>
                ))}
              </div>
              <div className="mt-2.5 rounded-lg bg-violet-600 py-2 text-center text-[10px] font-semibold text-white">{m.button}</div>
            </div>
          </div>
        </div>
      </div>
      <figcaption className="mt-4 text-center text-xs text-zinc-500">
        Örnek görünüm · Sitenize kendi adınız, fotoğraflarınız ve hizmetlerinizle kurulur
      </figcaption>
    </figure>
  );
}
