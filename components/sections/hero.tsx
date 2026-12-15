"use client";
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Spotlight } from "@/components/ui/spotlight";
import { SplineScene } from "@/components/ui/splite";
import { RevealText } from "@/components/ui/reveal-text";
import { ArrowRight, MessageCircle, Mic, Bot, Globe, Phone, CalendarCheck, Check } from "lucide-react";
import { track } from "@/components/analytics/google-analytics";

// Full set masaüstü için; mobilde performance için az kullanılır.
const PARTICLES = [
  { id: 0, x: 12, y: 18, size: 2.4, duration: 14, delay: 0.5 },
  { id: 1, x: 28, y: 62, size: 1.8, duration: 18, delay: 2.1 },
  { id: 2, x: 45, y: 24, size: 3.2, duration: 12, delay: 1.4 },
  { id: 3, x: 63, y: 78, size: 2.0, duration: 16, delay: 3.0 },
  { id: 4, x: 81, y: 35, size: 2.8, duration: 13, delay: 0.8 },
  { id: 5, x: 8, y: 88, size: 1.6, duration: 19, delay: 4.2 },
  { id: 6, x: 92, y: 12, size: 2.2, duration: 15, delay: 1.7 },
  { id: 7, x: 36, y: 50, size: 1.4, duration: 17, delay: 2.6 },
  { id: 8, x: 71, y: 6, size: 3.0, duration: 11, delay: 0.3 },
  { id: 9, x: 19, y: 41, size: 2.6, duration: 14, delay: 3.5 },
  { id: 10, x: 54, y: 94, size: 1.9, duration: 18, delay: 1.2 },
  { id: 11, x: 88, y: 70, size: 2.3, duration: 13, delay: 4.0 },
  { id: 12, x: 4, y: 30, size: 1.7, duration: 16, delay: 2.3 },
  { id: 13, x: 67, y: 47, size: 2.9, duration: 12, delay: 0.6 },
  { id: 14, x: 33, y: 84, size: 1.5, duration: 19, delay: 3.8 },
];

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const check = () => setIsMobile(window.matchMedia("(max-width: 768px)").matches);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);
  return isMobile;
}

function AnimatedGrid() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
            <path d="M 60 0 L 0 0 0 60" fill="none" stroke="rgba(139, 92, 246, 0.07)" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-[#8b5cf6]/12 rounded-full blur-[140px] animate-pulse" />
      <div
        className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-[#a78bfa]/8 rounded-full blur-[140px] animate-pulse"
        style={{ animationDelay: "2s" }}
      />
    </div>
  );
}

function FloatingParticles({ count = PARTICLES.length }: { count?: number }) {
  const slice = PARTICLES.slice(0, count);
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {slice.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full bg-white/30"
          style={{ left: `${p.x}%`, top: `${p.y}%`, width: p.size, height: p.size }}
          animate={{ y: [-20, 20, -20], opacity: [0.2, 0.6, 0.2] }}
          transition={{ duration: p.duration, repeat: Infinity, delay: p.delay, ease: "easeInOut" }}
        />
      ))}
    </div>
  );
}


// 3D sahne (1,3 MB) yavaş bağlantıda dakika sürebiliyor: sağ sütun hiçbir zaman boş kalmasın diye
// hemen görünen hafif kartlar. Sahne yüklenince robotun önünde, kenarlarda durur.
const WAVE = [5, 9, 14, 8, 16, 11, 6, 13, 9, 15, 7, 10, 5];
function HeroCallCards() {
  const card =
    "absolute rounded-2xl border border-white/10 bg-[#15121f]/80 backdrop-blur-md shadow-[0_20px_60px_-20px_rgba(0,0,0,0.8)]";
  return (
    <div className="pointer-events-none absolute inset-0 z-10" aria-hidden="true">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.9 }}
        className={`${card} top-[8%] right-0 w-[260px] p-4`}
      >
        <div className="flex items-center gap-2.5">
          <span className="relative flex h-9 w-9 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400">
            <Phone className="h-4 w-4" />
            <span className="absolute inset-0 rounded-full ring-2 ring-emerald-400/40 animate-ping" />
          </span>
          <div className="min-w-0">
            <p className="text-[13px] font-semibold text-white">Gelen arama</p>
            <p className="text-[11px] text-white/50">AI asistan cevapladı · 00:42</p>
          </div>
        </div>
        <div className="mt-3 flex h-5 items-center gap-[3px]">
          {WAVE.map((h, i) => (
            <span
              key={i}
              className="w-[3px] rounded-full bg-gradient-to-t from-brand to-brand-soft animate-pulse"
              style={{ height: h, animationDelay: `${i * 90}ms` }}
            />
          ))}
          <span className="ml-2 text-[11px] text-brand-soft">Türkçe konuşuyor…</span>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 1.3 }}
        className={`${card} bottom-[16%] left-0 w-[250px] p-4`}
      >
        <div className="flex items-start gap-2.5">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand/20 text-brand-soft">
            <CalendarCheck className="h-4 w-4" />
          </span>
          <div>
            <p className="text-[13px] font-semibold text-white">Randevu oluşturuldu</p>
            <p className="text-[11px] text-white/50">Perşembe 14:30 · takvime eklendi</p>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 1.7 }}
        className={`${card} bottom-[3%] right-[6%] max-w-[270px] px-4 py-3`}
      >
        <p className="flex items-center gap-1.5 text-[11px] text-white/50">
          <MessageCircle className="h-3.5 w-3.5 text-emerald-400" /> WhatsApp · 23:47
        </p>
        <p className="mt-1 text-[12.5px] text-white/85">&ldquo;Fiyat bilgisi alabilir miyim?&rdquo;</p>
        <p className="mt-1.5 flex items-center gap-1 text-[11px] text-emerald-400">
          <Check className="h-3.5 w-3.5" /> 4 saniyede yanıtlandı
        </p>
      </motion.div>
    </div>
  );
}

const subtitleWords = [
  { text: "Telefonu", delay: 0, accent: true },
  { text: "cevaplar,", delay: 80, accent: true },
  { text: "mesajı", delay: 160 },
  { text: "yazar,", delay: 220 },
  { text: "randevuyu", delay: 280 },
  { text: "açar.", delay: 340 },
  { text: "7/24", delay: 440, accent: true },
  { text: "Türkçe", delay: 500, accent: true },
  { text: "—", delay: 560 },
  { text: "müşterin", delay: 620 },
  { text: "hiç", delay: 680 },
  { text: "boş", delay: 740 },
  { text: "çalmaz.", delay: 800 },
];

export default function Hero() {
  const isMobile = useIsMobile();

  // Mobilde animasyon delay'leri dramatik şekilde kısaltılıyor — kullanıcı
  // 2sn beklemeden CTA'yı görsün. ScaleDelay 0..1 arası tüm gecikmeleri
  // çarpan etkisiyle azaltır.
  const dly = (d: number) => (isMobile ? d * 0.4 : d);

  const scrollToContact = () => {
    track("cta_demo_click", { source: "hero" });
    const el = document.getElementById("randevu") ?? document.getElementById("iletisim");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToServices = () => {
    track("nav_services_click", { source: "hero" });
    const el = document.getElementById("hizmetler");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const services = [
    { icon: <Mic className="w-4 h-4 sm:w-5 sm:h-5" />, label: "Sesli Arama" },
    { icon: <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5" />, label: "WhatsApp" },
    { icon: <Globe className="w-4 h-4 sm:w-5 sm:h-5" />, label: "Web Chat" },
    { icon: <Bot className="w-4 h-4 sm:w-5 sm:h-5" />, label: "CRM" },
  ];

  return (
    <section className="relative min-h-[100svh] md:min-h-screen flex items-center justify-center overflow-hidden bg-[color:var(--color-page)]">
      <AnimatedGrid />
      {/* Mobilde 6 partikül yeterli — daha az reflow, daha fluid scroll */}
      <FloatingParticles count={isMobile ? 6 : PARTICLES.length} />
      <Spotlight className="-top-40 left-0 md:left-60 md:-top-20" fill="white" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-24 sm:py-32 md:py-40">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <div className="text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-[color:var(--color-surface)] border border-[color:var(--color-border)] mb-6 sm:mb-8"
            >
              <div className="w-1.5 h-1.5 rounded-full bg-brand shadow-[0_0_8px_rgb(var(--brand))] animate-pulse" />
              <span className="text-[10px] sm:text-xs text-[color:var(--color-fg-secondary)] font-medium tracking-wide uppercase">
                AI Çağrı Merkezi · 7/24 Türkçe Cevaplar
              </span>
            </motion.div>

            <h1 className="sr-only">
              MakiCalls — AI Çağrı Merkezi ve Türkçe Sesli Asistan
            </h1>

            <div className="mb-3 sm:mb-4 lg:flex lg:justify-start flex justify-center" aria-hidden="true">
              <RevealText
                text="MakiCalls"
                fontSize="text-[44px] sm:text-6xl md:text-7xl lg:text-[88px]"
                letterDelay={0.07}
                gradient
              />
            </div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: dly(0.5) }}
              className="text-[22px] sm:text-3xl md:text-4xl font-light text-[color:var(--color-fg-secondary)] mb-5 sm:mb-6 leading-[1.25] tracking-tight"
            >
              <span className="text-brand-soft font-semibold">AI sesli asistan</span> telefonu açar,{" "}
              <span className="text-brand-soft font-semibold">chatbot</span> mesajı yazar.
            </motion.h2>

            <p className="text-[15px] sm:text-lg text-[color:var(--color-fg-muted)] max-w-xl lg:mx-0 mx-auto mb-8 sm:mb-10 leading-relaxed">
              {subtitleWords.map((w, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 12, filter: "blur(6px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  transition={{ duration: 0.4, delay: dly(0.8 + w.delay / 1000) }}
                  className={`inline-block mr-1.5 ${w.accent ? "text-[color:var(--color-fg)] font-semibold" : ""}`}
                >
                  {w.text}
                </motion.span>
              ))}
            </p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: dly(1.4) }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center lg:justify-start sm:justify-center gap-3 sm:gap-4 mb-8 sm:mb-10"
            >
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                onClick={scrollToContact}
                className="relative inline-flex group px-6 sm:px-8 min-h-[52px] sm:min-h-[56px] py-3.5 sm:py-4 rounded-full text-[15px] sm:text-base font-semibold text-white bg-gradient-to-br from-brand-soft via-brand to-brand-deep active:from-brand-deep active:via-brand-deep active:to-brand-deep transition-colors duration-200 shadow-[0_12px_40px_-10px_rgb(var(--brand)),inset_0_1px_0_rgba(255,255,255,0.15)] cursor-pointer ring-1 ring-inset ring-white/10"
              >
                <span className="flex items-center justify-center gap-2 w-full">
                  <Phone className="w-[18px] h-[18px]" />
                  Canlı Demo Talep Et
                  <ArrowRight className="w-[18px] h-[18px] group-hover:translate-x-1 transition-transform" />
                </span>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                onClick={scrollToServices}
                className="px-6 sm:px-8 min-h-[52px] sm:min-h-[56px] py-3.5 sm:py-4 rounded-full text-[15px] sm:text-base font-medium text-[color:var(--color-fg-secondary)] border border-[color:var(--color-border-strong)] hover:border-brand-soft/60 hover:text-[color:var(--color-fg)] hover:bg-brand/5 transition-all duration-300 backdrop-blur-sm bg-[color:var(--color-surface)]/60 flex items-center justify-center gap-2"
              >
                Hizmetleri Gör
                <ArrowRight className="w-4 h-4 text-brand-soft" />
              </motion.button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: dly(1.6) }}
              className="flex flex-wrap items-center lg:justify-start justify-center gap-2 sm:gap-3"
            >
              {services.map((s, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: dly(1.8 + i * 0.08) }}
                  className="flex items-center gap-2 px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-2xl bg-[color:var(--color-surface)]/80 border border-[color:var(--color-border)] hover:border-brand/40 hover:bg-brand/5 transition-all duration-300 cursor-default backdrop-blur-sm"
                >
                  <span className="text-brand-soft">{s.icon}</span>
                  <span className="text-[13px] sm:text-sm text-[color:var(--color-fg-secondary)] font-medium">{s.label}</span>
                </motion.div>
              ))}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.6 }}
            className="relative h-[400px] sm:h-[500px] lg:h-[600px] w-full hidden md:block"
          >
            <div className="absolute inset-0 rounded-3xl bg-brand/8 blur-3xl" />
            <HeroCallCards />
            <SplineScene
              scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
              className="w-full h-full"
            />
          </motion.div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[color:var(--color-page)] to-transparent pointer-events-none z-[5]" />
    </section>
  );
}
