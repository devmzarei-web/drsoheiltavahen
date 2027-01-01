"use client";

import { useEffect, useState, useMemo, useRef } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useSpring,
} from "framer-motion";
import { Phone, Sparkles, ArrowUp, ChevronDown, Info } from "lucide-react";
import Link from "next/link";
import Lenis from "lenis";
import { getMediaUrl } from "@/lib/cms";

// ----------------------------------------------------------------------
// Reusable High-End Masked Text Reveal
// ----------------------------------------------------------------------
function MaskedReveal({
  children,
  delay = 0,
}: {
  children: React.ReactNode;
  delay?: number;
}) {
  return (
    <div className="overflow-hidden">
      <motion.div
        initial={{ y: "100%", opacity: 0, rotate: 2 }}
        whileInView={{ y: 0, opacity: 1, rotate: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay }}
      >
        {children}
      </motion.div>
    </div>
  );
}

// ----------------------------------------------------------------------
// Floating Particles Background System (Client-Side Only)
// ----------------------------------------------------------------------
function FloatingParticles({ color }: { color: string }) {
  const [particles, setParticles] = useState<
    Array<{
      id: number;
      size: number;
      left: number;
      top: number;
      duration: number;
      delay: number;
    }>
  >([]);

  useEffect(() => {
    const animationFrame = requestAnimationFrame(() => {
      setParticles(
        Array.from({ length: 15 }).map((_, i) => ({
          id: i,
          size: Math.random() * 6 + 3,
          left: Math.random() * 100,
          top: Math.random() * 100,
          duration: Math.random() * 20 + 20,
          delay: Math.random() * 5,
        })),
      );
    });

    return () => cancelAnimationFrame(animationFrame);
  }, []);

  if (particles.length === 0) return null;

  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden mix-blend-multiply">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full blur-[2px]"
          style={{
            backgroundColor: color,
            width: p.size,
            height: p.size,
            left: `${p.left}%`,
            top: `${p.top}%`,
            opacity: 0.15,
          }}
          animate={{
            y: ["0%", "-200%", "0%"],
            x: ["0%", "50%", "0%"],
            opacity: [0.15, 0.3, 0.15],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            ease: "linear",
            delay: p.delay,
          }}
        />
      ))}
    </div>
  );
}

// ----------------------------------------------------------------------
// Glamorous FAQ Accordion Component
// ----------------------------------------------------------------------
function FAQItem({
  question,
  answer,
  accentColor,
}: {
  question: string;
  answer: string;
  accentColor: string;
}) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div
      className="border-b last:border-0 py-4 cursor-pointer group"
      style={{
        borderColor: `color-mix(in srgb, ${accentColor} 20%, transparent)`,
      }}
      onClick={() => setIsOpen(!isOpen)}
    >
      <div className="flex justify-between items-center gap-4">
        <h4 className="font-bold text-sm transition-colors group-hover:opacity-80">
          {question}
        </h4>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        >
          <ChevronDown size={16} style={{ color: accentColor }} />
        </motion.div>
      </div>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <p
              className="pt-3 text-sm leading-relaxed opacity-80 text-justify pr-3 border-r-2"
              style={{ borderColor: accentColor }}
            >
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ----------------------------------------------------------------------
// Types & Interfaces
// ----------------------------------------------------------------------
type MediaFile = { url?: string; alt?: string } | string;
type ArticleBlock = {
  id: string;
  blockType: "textSection" | "mediaSection" | "glassCardsSection";
  title?: string;
  subtitle?: string;
  body?: string;
  faqs?: Array<{ id?: string; question: string; answer: string }>;

  // Updated Media Items for Dual-Video Support
  mediaItems?: Array<{
    id?: string;
    mediaType: "image" | "video";
    file: MediaFile;
  }>;

  caption?: string;
  cards?: Array<{ id: string; title: string; description: string }>;
};

type VisualSettings = {
  backgroundColor?: string;
  surfaceColor?: string;
  textColor?: string;
  mutedTextColor?: string;
  accentColor?: string;
  darkSectionBackgroundColor?: string;
  darkSectionTextColor?: string;
  backgroundEffect?: "none" | "particles";
};

type ClientServiceProps = {
  title?: string;
  shortDescription?: string;
  heroImage?: MediaFile;
  visual?: VisualSettings;
  articleBlocks?: ArticleBlock[];
};

// ----------------------------------------------------------------------
// Main Component
// ----------------------------------------------------------------------
export function TreatmentArticleClient({
  service,
}: {
  service: ClientServiceProps;
}) {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    const handleScroll = () => setShowScrollTop(window.scrollY > 600);
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      lenis.destroy();
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scrollToTop = (e?: { preventDefault?: () => void }) => {
    if (e && e.preventDefault) e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (window.location.hash) {
      history.pushState("", document.title, window.location.pathname + window.location.search);
    }
  };

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const rawHeroY = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const heroY = useSpring(rawHeroY, { stiffness: 100, damping: 30, mass: 0.5 });
  const heroOpacity = useTransform(scrollYProgress, [0, 0.4], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.5], [1, 1.05]);

  const blocks = useMemo(
    () => (service.articleBlocks || []) as ArticleBlock[],
    [service.articleBlocks],
  );
  const heroImageUrl = getMediaUrl(service.heroImage);

  const visual = service.visual || {};
  const bgColor = visual.backgroundColor || "#F9F5ED";
  const surfaceColor = visual.surfaceColor || "#FFF8EF";
  const textColor = visual.textColor || "#11100E";
  const mutedTextColor = visual.mutedTextColor || "#7E6A52";
  const accentColor = visual.accentColor || "#B89C82";
  const darkBg = visual.darkSectionBackgroundColor || "#11100E";
  const darkText = visual.darkSectionTextColor || "#F9F5ED";
  const backgroundEffect = visual.backgroundEffect || "particles";

  return (
    <div
      ref={containerRef}
      className="relative min-h-screen overflow-hidden selection:bg-black selection:text-white"
      style={{ backgroundColor: bgColor, color: textColor }}
      dir="rtl"
    >
      {/* Dynamic Background Engine */}
      {backgroundEffect === "particles" && (
        <FloatingParticles color={accentColor} />
      )}

      {/* Cinematic Ambient Blurs */}
      <div
        className="fixed top-1/4 -right-32 w-80 h-80 rounded-full blur-[120px] opacity-15 pointer-events-none"
        style={{ backgroundColor: accentColor }}
      />
      <div
        className="fixed bottom-1/4 -left-32 w-[30rem] h-[30rem] rounded-full blur-[140px] opacity-[0.08] pointer-events-none"
        style={{ backgroundColor: textColor }}
      />

      {/* 1. Cinematic Hero Section */}
      <section className="relative h-screen min-h-[700px] flex flex-col justify-end pb-24 overflow-hidden transform-gpu">
        {heroImageUrl && (
          <motion.div
            style={{ y: heroY, opacity: heroOpacity, scale: heroScale }}
            className="absolute inset-0 z-0 origin-bottom"
          >
            <div
              className="absolute inset-0 z-10"
              style={{
                background: `linear-gradient(to top, ${bgColor} 0%, transparent 40%)`,
              }}
            />
            <div className="absolute inset-0 z-10 bg-black/30" />
            <img
              src={heroImageUrl}
              alt={service.title}
              className="w-full h-full object-cover object-center"
            />
          </motion.div>
        )}

        <div className="container-soft relative z-20 max-w-[90rem] mx-auto px-6 text-right">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
          >
            <div className="mb-4 flex items-center justify-start">
              <span
                className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.1em] px-4 py-2 rounded-full backdrop-blur-md border shadow-sm"
                style={{
                  backgroundColor: `color-mix(in srgb, ${surfaceColor} 80%, transparent)`,
                  borderColor: `color-mix(in srgb, ${accentColor} 30%, transparent)`,
                  color: textColor,
                }}
              >
                <Sparkles size={12} style={{ color: accentColor }} />
                تکنولوژی دیجیتال
              </span>
            </div>

            <MaskedReveal delay={0.2}>
              <h1
                className="font-display text-4xl font-black md:text-6xl lg:text-7xl tracking-tighter leading-[1.1]"
                style={{ color: darkText }}
              >
                {service.title}
              </h1>
            </MaskedReveal>

            <MaskedReveal delay={0.4}>
              <p
                className="mt-6 max-w-3xl text-sm font-medium leading-relaxed md:text-lg md:leading-[2] text-justify"
                style={{
                  color: `color-mix(in srgb, ${darkText} 85%, transparent)`,
                }}
              >
                {service.shortDescription}
              </p>
            </MaskedReveal>
          </motion.div>
        </div>
      </section>

      {/* 2. Article Blocks Engine */}
      <div className="relative z-20 container-soft mx-auto px-6 py-16 space-y-24">
        {blocks.map((block, index) => {
          switch (block.blockType) {
            case "textSection":
              return (
                <section
                  key={block.id}
                  className="w-full max-w-[90rem] mx-auto"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 relative">
                    {/* Main Content Area */}
                    <div className="lg:col-span-8">
                      <div className="relative">
                        <MaskedReveal>
                          {block.subtitle && (
                            <p
                              className="text-xs font-black uppercase tracking-[0.15em] mb-4 flex items-center gap-3"
                              style={{ color: accentColor }}
                            >
                              <span className="w-8 h-px bg-current"></span>
                              {block.subtitle}
                            </p>
                          )}
                        </MaskedReveal>
                        <MaskedReveal delay={0.1}>
                          <h2 className="font-display text-3xl font-black md:text-4xl mb-6 tracking-tight">
                            {block.title}
                          </h2>
                        </MaskedReveal>

                        <motion.div
                          initial={{ opacity: 0, y: 20 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true, margin: "-100px" }}
                          transition={{
                            duration: 0.8,
                            ease: "easeOut",
                            delay: 0.2,
                          }}
                        >
                          <p
                            className="text-sm md:text-base font-medium leading-loose md:leading-[2] whitespace-pre-line text-justify relative z-10"
                            style={{ color: mutedTextColor }}
                          >
                            {block.body}
                          </p>
                        </motion.div>
                      </div>
                    </div>

                    {/* CMS-Driven FAQ Sidebar */}
                    <div className="lg:col-span-4">
                      {block.faqs && block.faqs.length > 0 && (
                        <motion.div
                          className="sticky top-24 rounded-[1.5rem] p-6 border backdrop-blur-xl shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)]"
                          initial={{ opacity: 0, x: -30 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 1 }}
                          style={{
                            backgroundColor: `color-mix(in srgb, ${surfaceColor} 70%, transparent)`,
                            borderColor: `color-mix(in srgb, ${accentColor} 20%, transparent)`,
                          }}
                        >
                          <div
                            className="flex items-center gap-3 mb-4 pb-4 border-b"
                            style={{
                              borderColor: `color-mix(in srgb, ${accentColor} 20%, transparent)`,
                            }}
                          >
                            <div
                              className="w-8 h-8 rounded-full flex items-center justify-center"
                              style={{
                                backgroundColor: `color-mix(in srgb, ${accentColor} 20%, transparent)`,
                              }}
                            >
                              <Info size={16} style={{ color: accentColor }} />
                            </div>
                            <h3 className="font-display text-lg font-black">
                              سوالات متداول
                            </h3>
                          </div>

                          <div className="flex flex-col">
                            {block.faqs.map((faq, idx) => (
                              <FAQItem
                                key={faq.id || idx}
                                question={faq.question}
                                answer={faq.answer}
                                accentColor={accentColor}
                              />
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </div>
                  </div>
                </section>
              );

            case "mediaSection":
              const items = block.mediaItems || [];
              if (items.length === 0) return null;

              return (
                <section
                  key={block.id}
                  className="w-full max-w-[90rem] mx-auto flex flex-col items-center"
                >
                  {block.title && (
                    <div
                      className="w-full mb-6 text-right pr-6 border-r-4"
                      style={{ borderColor: accentColor }}
                    >
                      <MaskedReveal>
                        <h2 className="font-display text-2xl md:text-3xl font-black">
                          {block.title}
                        </h2>
                      </MaskedReveal>
                    </div>
                  )}

                  {/* Smart Grid for 1 or 2 items side-by-side */}
                  <div
                    className={`w-full flex flex-col md:flex-row justify-center items-center gap-6 ${items.length === 2 ? "max-w-5xl" : "max-w-3xl"}`}
                  >
                    {items.map((item, idx) => {
                      const fileUrl = getMediaUrl(item.file);
                      if (!fileUrl) return null;

                      return (
                        <motion.div
                          key={item.id || idx}
                          initial={{ opacity: 0, scale: 0.95, y: 30 }}
                          whileInView={{ opacity: 1, scale: 1, y: 0 }}
                          viewport={{ once: true, margin: "-100px" }}
                          transition={{
                            duration: 1.2,
                            ease: [0.22, 1, 0.36, 1],
                            delay: idx * 0.15,
                          }}
                          className={`relative rounded-[1.5rem] overflow-hidden group shadow-lg ring-1 ring-white/10 mx-auto ${
                            item.mediaType === "video" ? "w-fit max-w-full" : "flex-1 w-full"
                          }`}
                          style={{ backgroundColor: darkBg }}
                        >
                          {item.mediaType === "video" ? (
                            <video
                              src={fileUrl}
                              controls
                              playsInline
                              className="w-auto h-auto max-h-[65vh] object-contain transform-gpu mx-auto"
                            />
                          ) : (
                            <img
                              src={fileUrl}
                              alt={block.title || ""}
                              className="w-full h-auto max-h-[65vh] object-contain transform-gpu transition-transform duration-1000 group-hover:scale-[1.02]"
                            />
                          )}
                        </motion.div>
                      );
                    })}
                  </div>

                  {block.caption && (
                    <motion.p
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      transition={{ delay: 0.4 }}
                      className="mt-6 text-center text-xs font-bold uppercase tracking-[0.05em]"
                      style={{ color: mutedTextColor }}
                    >
                      {block.caption}
                    </motion.p>
                  )}
                </section>
              );

            case "glassCardsSection":
              return (
                <section
                  key={block.id}
                  className="w-full max-w-[90rem] mx-auto"
                >
                  <div className="mb-10 flex flex-col items-center justify-center text-center">
                    <MaskedReveal>
                      <h2 className="font-display text-2xl font-black md:text-4xl tracking-tight mb-3">
                        {block.title}
                      </h2>
                    </MaskedReveal>
                    <div
                      className="w-16 h-1 rounded-full"
                      style={{ backgroundColor: accentColor }}
                    />
                  </div>

                  <div className="flex flex-wrap justify-center gap-4 lg:gap-6">
                    {block.cards?.map((card, idx) => (
                      <motion.div
                        key={card.id || idx}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{
                          duration: 0.8,
                          ease: [0.22, 1, 0.36, 1],
                          delay: idx * 0.1,
                        }}
                        className="w-full sm:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1.5rem)] max-w-[280px]"
                      >
                        <div
                          className="group relative h-full rounded-[1.5rem] p-6 overflow-hidden transition-all duration-500 hover:-translate-y-1.5 border backdrop-blur-md"
                          style={{
                            backgroundColor: `color-mix(in srgb, ${surfaceColor} 65%, transparent)`,
                            borderColor: `color-mix(in srgb, ${accentColor} 15%, transparent)`,
                            boxShadow: `0 10px 25px -5px color-mix(in srgb, ${accentColor} 10%, transparent)`,
                          }}
                        >
                          <div
                            className="absolute -top-6 -right-6 w-24 h-24 rounded-full blur-[40px] opacity-0 group-hover:opacity-40 transition-opacity duration-700 pointer-events-none"
                            style={{ backgroundColor: accentColor }}
                          />

                          <div className="relative z-10 flex flex-col items-center text-center">
                            <div
                              className="mb-5 flex items-center justify-center w-12 h-12 rounded-2xl border shadow-inner transition-transform duration-500 group-hover:scale-110"
                              style={{
                                borderColor: `color-mix(in srgb, ${accentColor} 30%, transparent)`,
                                backgroundColor: bgColor,
                              }}
                            >
                              <Sparkles
                                size={18}
                                style={{ color: accentColor }}
                              />
                            </div>
                            <h3 className="font-display text-lg font-black mb-2">
                              {card.title}
                            </h3>
                            <p
                              className="text-xs md:text-sm font-medium leading-relaxed opacity-90"
                              style={{ color: mutedTextColor }}
                            >
                              {card.description}
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </section>
              );

            default:
              return null;
          }
        })}

        {/* 3. Global CTA Block */}
        <motion.section
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="w-full max-w-4xl mx-auto pt-8"
        >
          <div
            className="relative overflow-hidden rounded-[2rem] p-10 md:p-14 text-center border shadow-xl group"
            style={{
              backgroundColor: darkBg,
              color: darkText,
              borderColor: `color-mix(in srgb, ${accentColor} 20%, transparent)`,
            }}
          >
            <div
              className="absolute inset-0 z-0 pointer-events-none opacity-10 group-hover:opacity-20 transition-opacity duration-1000"
              style={{
                background: `radial-gradient(circle at center, ${accentColor} 0%, transparent 70%)`,
              }}
            />

            <div className="relative z-10 flex flex-col items-center">
              <h2 className="font-display text-2xl font-black md:text-3xl leading-tight tracking-tight mb-4">
                نیاز به مشاوره تخصصی دارید؟
              </h2>
              <p
                className="max-w-xl text-sm md:text-base font-medium leading-relaxed mb-8"
                style={{
                  color: `color-mix(in srgb, ${darkText} 70%, transparent)`,
                }}
              >
                تیم درمانی کلینیک دکتر سهیل تواهن آماده ارائه اطلاعات تکمیلی و
                هماهنگی زمان مراجعه شما می‌باشد.
              </p>

              <Link
                href="/contact"
                className="group/btn relative inline-flex items-center justify-center gap-3 rounded-full px-8 py-3 text-sm md:text-base font-black overflow-hidden transition-transform duration-300 hover:scale-[1.02] active:scale-[0.98]"
                style={{ backgroundColor: darkText, color: darkBg }}
              >
                <Phone
                  size={18}
                  strokeWidth={2.5}
                  className="relative z-10 transition-transform duration-300 group-hover/btn:-rotate-12"
                />
                <span className="relative z-10">ارتباط با کلینیک</span>
                <div
                  className="absolute inset-0 w-full h-full transform-gpu translate-x-full group-hover/btn:translate-x-0 transition-transform duration-500 ease-out"
                  style={{ backgroundColor: accentColor }}
                />
              </Link>
            </div>
          </div>
        </motion.section>
      </div>

      {/* 4. Floating HUD Back to Top */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.5, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.5, y: 30 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            type="button"
            onClick={scrollToTop}
            className="fixed bottom-8 left-8 z-50 flex h-12 w-12 items-center justify-center rounded-full border shadow-lg backdrop-blur-xl transition-transform duration-300 hover:-translate-y-1"
            style={{
              backgroundColor: `color-mix(in srgb, ${surfaceColor} 90%, transparent)`,
              borderColor: `color-mix(in srgb, ${accentColor} 40%, transparent)`,
              color: textColor,
            }}
          >
            <ArrowUp size={18} strokeWidth={2.5} />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
