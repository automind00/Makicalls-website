/**
 * MakiCalls yazı logosu — kartvizitle aynı: gümüş "Maki", mor "Calls",
 * "i" harfinin noktası yerine 5 çubuklu ses dalgası. Boyutu font-size ile (className) verilir.
 *
 * ÖNEMLİ (Safari/iPhone): background-clip:text olan bir yazının İÇİNE başka öğe konmaz.
 * WebKit iç içe öğeleri çizmiyor; "ı" görünmüyor ve logo "Mak Calls" okunuyordu.
 * Bu yüzden her parça (Mak, ı, Calls) kendi gradyanını taşıyan KARDEŞ öğedir; ses dalgası
 * gradyanlı yazının dışında, ayrı bir katmandır.
 */
const SILVER = "bg-gradient-to-b from-white via-zinc-200 to-zinc-400 bg-clip-text text-transparent";
const VIOLET = "bg-gradient-to-b from-violet-400 via-violet-500 to-violet-700 bg-clip-text text-transparent";

export default function BrandWordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-end font-bold tracking-[-0.02em] leading-none ${className}`}>
      <span className="sr-only">MakiCalls</span>
      <span aria-hidden className="inline-flex items-end">
        <span className={SILVER}>Mak</span>
        <span className="relative inline-block">
          <span className={SILVER}>ı</span>
          <span className="absolute left-1/2 bottom-[86%] flex h-[0.24em] -translate-x-1/2 items-center gap-[0.032em]">
            {[45, 75, 100, 75, 45].map((h, i) => (
              <span key={i} className="block w-[0.045em] rounded-full bg-violet-500" style={{ height: `${h}%` }} />
            ))}
          </span>
        </span>
        <span className={VIOLET}>Calls</span>
      </span>
    </span>
  );
}
