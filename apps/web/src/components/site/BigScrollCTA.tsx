"use client";

import Link from "next/link";
import { Phone } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import type { HomeBigScrollCTA } from "@/types/cms";

type ExtendedBigScrollCTA = Omit<HomeBigScrollCTA, "title"> & {
  titles?: Array<{ text: string; id?: string }>;
};

type BigScrollCTAProps = {
  section?: ExtendedBigScrollCTA;
};

export function BigScrollCTA({ section }: BigScrollCTAProps) {
  const containerRef = useRef<HTMLElement | null>(null);
  const [hasStarted, setHasStarted] = useState(false);
  const [currentText, setCurrentText] = useState("");
  const [loopIndex, setLoopIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const rawPhrases = section?.titles?.map((item) => item.text) || [];
  const phrases =
    rawPhrases.length > 0 ? rawPhrases : ["آماده شروع درمان هستید؟"];

  // Tracks section visibility to trigger typewriter on scroll entry
  useEffect(() => {
    const element = containerRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasStarted(true);
          observer.unobserve(element);
        }
      },
      { threshold: 0.15 },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  // Bulletproof Typewriter State Machine Engine
  useEffect(() => {
    if (!hasStarted) return;

    const currentPhrase = phrases[loopIndex % phrases.length];

    // Dynamic operational pacing delays
    let speedDelay = isDeleting ? 35 : 70;

    if (!isDeleting && currentText === currentPhrase) {
      speedDelay = 2200; // Time phrase stays fully visible on screen
    } else if (isDeleting && currentText === "") {
      speedDelay = 300; // Time system pauses on empty space before next phrase
    }

    const timer = setTimeout(() => {
      if (!isDeleting) {
        if (currentText === currentPhrase) {
          setIsDeleting(true);
        } else {
          // Progress text printing character by character forward safely
          setCurrentText(currentPhrase.slice(0, currentText.length + 1));
        }
      } else {
        if (currentText === "") {
          setIsDeleting(false);
          setLoopIndex((prev) => prev + 1);
        } else {
          // Fix: Enforce a safe positive bounds constraint to prevent negative index slicer pops
          const secureLength = Math.max(0, currentText.length - 1);
          setCurrentText(currentPhrase.slice(0, secureLength));
        }
      }
    }, speedDelay);

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, hasStarted, loopIndex, phrases]);

  if (section?.enabled === false) return null;

  const backgroundColor = section?.backgroundColor || "#000000";
  const textColor = section?.textColor || "#ffffff";
  const mutedColor = section?.mutedTextColor || "rgba(255,255,255,0.68)";
  const progressColor = section?.progressColor || "#D8B47C";
  const secondaryButtonBg =
    section?.secondaryButtonBackgroundColor || "rgba(255,255,255,0.08)";
  const secondaryButtonText = section?.secondaryButtonTextColor || "#ffffff";

  return (
    <section
      ref={containerRef}
      className="relative overflow-hidden py-14 md:py-16 text-white transform-gpu"
      style={{ backgroundColor, color: textColor }}
    >
      {/* Background Decorative Ambient Gradients */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: `
            radial-gradient(circle at 16% 12%, ${progressColor}18, transparent 35%),
            radial-gradient(circle at 86% 86%, rgba(255,255,255,0.05), transparent 35%),
            radial-gradient(circle at 50% 50%, rgba(255,255,255,0.03), transparent 60%)
          `,
        }}
      />

      <div className="container-soft max-w-4xl relative z-10 flex flex-col items-center text-center gap-6">
        {/* Compact Title Layer */}
        <div className="w-full flex flex-col items-center select-none">
          <div className="relative min-h-[1.4em] flex items-center justify-center">
            <h2
              className="font-display font-black leading-tight tracking-[-0.03em] text-2xl sm:text-4xl md:text-5xl inline-flex items-center justify-center"
              dir="rtl"
              style={{
                color: textColor,
                textShadow:
                  currentText.length > 0
                    ? `0 0 40px ${progressColor}30`
                    : "none",
              }}
            >
              <span>{currentText}</span>

              <span
                className="inline-block w-[2.5px] h-[0.85em] mr-1 animate-pulse align-middle"
                style={{ backgroundColor: progressColor }}
              />
            </h2>
          </div>
        </div>

        {/* Premium Call-To-Action Glass Box */}
        <motion.div
          initial={{ opacity: 0, y: 15, scale: 0.99 }}
          animate={hasStarted ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{
            type: "spring",
            stiffness: 100,
            damping: 20,
            delay: 0.15,
          }}
          className="w-full max-w-3xl"
        >
          <div className="relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/[0.02] px-5 py-10 shadow-2xl backdrop-blur-xl md:px-10 md:py-10">
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background: `radial-gradient(circle at 50% 0%, ${progressColor}12, transparent 50%)`,
              }}
            />

            <div className="relative z-10 flex flex-col items-center">
              <p
                className="font-display text-3xl font-black leading-tight tracking-tight md:text-5xl lg:text-6xl"
                style={{ color: textColor }}
              >
                ارتباط با کلینیک
                <br />و هماهنگی نوبت
              </p>

              <p
                className="mx-auto mt-4 max-w-xl text-xs font-medium leading-relaxed opacity-85 md:text-sm md:leading-6"
                style={{ color: mutedColor }}
              >
                {section?.subtitle ||
                  "برای رزرو نوبت، دریافت مشاوره درمان یا بررسی بازسازی کامل دهان، فرم مربوطه را تکمیل کنید."}
              </p>

              <div className="mt-8 flex justify-center w-full">
                <Link
                  href={section?.secondaryButtonUrl || "/contact"}
                  className="inline-flex items-center justify-center gap-3 rounded-full border border-white/20 px-8 py-4 text-sm font-black shadow-2xl backdrop-blur transition-all duration-300 hover:bg-white hover:text-black hover:border-white hover:scale-[1.02] active:scale-[0.98] hover:-translate-y-0.5 min-w-[220px]"
                  style={{
                    backgroundColor: secondaryButtonBg,
                    color: secondaryButtonText,
                  }}
                >
                  <Phone size={16} strokeWidth={2.5} />
                  {section?.secondaryButtonLabel || "تماس با کلینیک"}
                </Link>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
