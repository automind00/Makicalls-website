"use client";

import { MessageCircle, Phone } from "lucide-react";
import { track } from "@/components/analytics/google-analytics";
import { KART_PHONE } from "@/lib/kart";

/** Alt sabit çubuk: WhatsApp'tan ücretsiz taslak iste + Ara. */
export default function KartCta({ waHref, sektor }: { waHref: string; sektor?: string }) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-black/85 backdrop-blur-md pb-[env(safe-area-inset-bottom)]">
      <div className="mx-auto flex max-w-xl gap-2 px-4 py-3">
        <a
          href={waHref}
          target="_blank"
          rel="noopener"
          onClick={() => track("kart_whatsapp", { sektor: sektor ?? "genel" })}
          className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-violet-600 px-4 py-3.5 text-[15px] font-semibold text-white shadow-[0_0_40px_-10px_rgba(139,92,246,.8)] transition hover:bg-violet-500 active:scale-[.98]"
        >
          <MessageCircle className="h-5 w-5" aria-hidden />
          Ücretsiz taslak iste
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
