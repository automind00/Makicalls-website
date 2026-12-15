"use client";

import { MessageCircle, Phone } from "lucide-react";
import { track } from "@/components/analytics/google-analytics";
import { KART_PHONE } from "@/lib/kart";

/** Alt sabit çubuk: WhatsApp + Ara. Masaüstünde solda kısa güven cümlesi. */
export default function KartCta({ waHref, sektor, label = "Ücretsiz taslak iste" }: { waHref: string; sektor?: string; label?: string }) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-[#09090b]/85 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center gap-2 px-4 py-3 sm:px-8">
        <p className="mr-auto hidden text-sm text-zinc-400 md:block">
          <span className="font-semibold text-white">Ekrem Hindioğlu</span> · Sorularınıza doğrudan ben dönüyorum.
        </p>
        <a
          href={waHref}
          target="_blank"
          rel="noopener"
          onClick={() => track("kart_whatsapp", { sektor: sektor ?? "genel" })}
          className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-violet-600 px-5 py-3.5 text-[15px] font-semibold text-white shadow-[0_0_40px_-10px_rgba(139,92,246,.8)] transition hover:bg-violet-500 active:scale-[.98] md:flex-none"
        >
          <MessageCircle className="h-5 w-5" aria-hidden />
          {label}
        </a>
        <a
          href={`tel:+${KART_PHONE}`}
          onClick={() => track("kart_ara", { sektor: sektor ?? "genel" })}
          className="flex items-center justify-center gap-2 rounded-xl border border-white/15 px-5 py-3.5 text-[15px] font-semibold text-white transition hover:bg-white/5 active:scale-[.98]"
        >
          <Phone className="h-5 w-5" aria-hidden />
          Ara
        </a>
      </div>
    </div>
  );
}
