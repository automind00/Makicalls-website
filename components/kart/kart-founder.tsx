import Image from "next/image";
import { MessageCircle, Phone } from "lucide-react";
import { KART_PHONE, KART_PHONE_DISPLAY, kartWaLink } from "@/lib/kart";

/**
 * Kurucu kartı. QR'ı okutan kişi Ekrem'le az önce tanışmıştır:
 * "az önce konuştuğum kişi bu, işimle bizzat o ilgilenecek, ona doğrudan ulaşırım."
 * Portre: kurucu-portre.jpg (4:5, orijinaldeki filigran kırpılmış).
 */
export function KartFounder() {
  return (
    <section aria-labelledby="muhatap" className="mt-10">
      <div className="rounded-3xl bg-gradient-to-b from-violet-500/40 via-white/10 to-white/5 p-px">
        <div className="rounded-[23px] bg-[#0e0d13] p-4">
          <div className="flex gap-4">
            <Image
              src="/kurucu-portre.jpg"
              alt="Ekrem Hindioğlu, MakiCalls kurucusu"
              width={560}
              height={700}
              sizes="128px"
              className="h-40 w-32 shrink-0 rounded-2xl object-cover"
            />
            <div className="flex min-w-0 flex-col justify-center">
              <p className="text-[11px] font-semibold uppercase tracking-[.18em] text-violet-400">Muhatabınız</p>
              <h2 id="muhatap" className="mt-1.5 text-[22px] font-bold leading-tight tracking-tight text-white">
                Ekrem Hindioğlu
              </h2>
              <p className="mt-0.5 text-sm text-zinc-400">Kurucu, MakiCalls</p>
            </div>
          </div>
          <p className="mt-4 text-[15px] leading-relaxed text-zinc-200">
            Sitenizi taslaktan teslime kadar ben hazırlıyorum. Arada çağrı merkezi ya da başka bir ekip yok; sorunuz ve
            değişiklik isteğiniz için doğrudan bana yazarsınız.
          </p>
          <div className="mt-4 grid grid-cols-2 gap-2">
            <a
              href={`tel:+${KART_PHONE}`}
              className="flex items-center justify-center gap-2 rounded-xl border border-white/12 bg-white/[.04] px-3 py-3 text-sm font-semibold text-white transition hover:bg-white/[.08]"
            >
              <Phone className="h-4 w-4 text-violet-300" aria-hidden />
              {KART_PHONE_DISPLAY}
            </a>
            <a
              href={kartWaLink()}
              target="_blank"
              rel="noopener"
              className="flex items-center justify-center gap-2 rounded-xl border border-white/12 bg-white/[.04] px-3 py-3 text-sm font-semibold text-white transition hover:bg-white/[.08]"
            >
              <MessageCircle className="h-4 w-4 text-violet-300" aria-hidden />
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Sektör sayfalarının sonundaki kısa imza. */
export function KartFounderSign() {
  return (
    <section className="mt-12 text-center">
      <Image
        src="/kurucu-portre.jpg"
        alt="Ekrem Hindioğlu"
        width={560}
        height={700}
        sizes="72px"
        className="mx-auto h-[72px] w-[72px] rounded-full object-cover object-top ring-2 ring-violet-500/50 ring-offset-4 ring-offset-[#0a0a0b]"
      />
      <p className="mt-5 text-[22px] font-bold leading-tight text-white">Taslağınızı ben hazırlarım.</p>
      <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-zinc-400">
        İşletmenizin adını yazmanız yeterli. Beğenmezseniz hiçbir ücret ödemezsiniz.
      </p>
      <p className="mt-3 text-sm font-semibold text-zinc-300">
        Ekrem Hindioğlu <span className="font-normal text-zinc-500">· Kurucu, MakiCalls</span>
      </p>
    </section>
  );
}
