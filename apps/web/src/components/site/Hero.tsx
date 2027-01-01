"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { getMediaUrl } from "@/lib/cms";
import type { Homepage } from "@/types/cms";

type ExtendedHero = Homepage["hero"] & {
  heroTitle?: string;
  heroSubtitle?: string;
  heroDescription?: string;
  heroTitleColor?: string;
  heroSubtitleColor?: string;
  heroDescriptionColor?: string;
};

type HeroProps = {
  hero?: ExtendedHero;
};

export function Hero({ hero }: HeroProps) {
  const prefersReducedMotion = useReducedMotion();
  const desktopImage = getMediaUrl(hero?.imageDesktop);
  const mobileImage = getMediaUrl(hero?.imageMobile);

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width);
    mouseY.set((e.clientY - rect.top) / rect.height);
  };

  const smoothOptions = { stiffness: 40, damping: 30, mass: 0.5 };
  const smoothX = useSpring(mouseX, smoothOptions);
  const smoothY = useSpring(mouseY, smoothOptions);

  const bgX = useTransform(smoothX, [0, 1], ["1.5%", "-1.5%"]);
  const bgY = useTransform(smoothY, [0, 1], ["1.5%", "-1.5%"]);

  return (
    <section
      className="relative min-h-screen overflow-hidden bg-[#050505]"
      onMouseMove={handleMouseMove}
    >
      <h1 className="sr-only">
        {hero?.hiddenH1 ||
          "دکتر سهیل تواهن، دندانپزشک زیبایی و بازسازی کامل دهان در آبادان"}
      </h1>

      {/* Layer 1: Base Image (subtle mouse parallax) */}
      <motion.div
        className="absolute inset-[-4%] z-0"
        style={prefersReducedMotion ? undefined : { x: bgX, y: bgY }}
      >
        {desktopImage ? (
          <div
            className="hero-image-crisp absolute inset-0 hidden bg-cover bg-center md:block"
            role="img"
            aria-label={hero?.imageAlt || "دکتر سهیل تواهن"}
            style={{ backgroundImage: `url(${desktopImage})` }}
          />
        ) : null}

        {mobileImage || desktopImage ? (
          <div
            className="hero-image-crisp absolute inset-0 bg-cover bg-center md:hidden"
            role="img"
            aria-label={hero?.imageAlt || "دکتر سهیل تواهن"}
            style={{
              backgroundImage: `url(${mobileImage || desktopImage})`,
            }}
          />
        ) : null}
      </motion.div>

      {/* Layer 2: Warm Cinematic Vignette & Subtle Editorial Grain */}
      <div
        className="pointer-events-none absolute inset-0 z-10"
        style={{
          background: `
            radial-gradient(circle at 78% 36%, rgba(197,168,128,0.14) 0%, transparent 45%),
            linear-gradient(270deg, rgba(10,8,6,0.52) 0%, rgba(10,8,6,0.22) 48%, rgba(10,8,6,0.12) 100%),
            linear-gradient(180deg, rgba(10,8,6,0.34) 0%, transparent 28%, transparent 72%, rgba(10,8,6,0.48) 100%)
          `,
        }}
      />
      <div
        className="pointer-events-none absolute inset-0 z-10 opacity-[0.035] mix-blend-overlay"
        style={{
          backgroundImage:
            "radial-gradient(rgba(255,255,255,0.6) 0.5px, transparent 0.5px)",
          backgroundSize: "3px 3px",
        }}
      />

      {/* Layer 3: Editorial Typography & Refined CTA */}
      <div className="container-soft relative z-30 flex min-h-screen items-start pt-24 md:items-center md:justify-start md:pt-32 md:pb-16 lg:px-24">
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto md:mx-0">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, x: 28 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.85, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center"
          >
            <p
              className="mb-4 font-display text-lg md:text-2xl font-bold tracking-[0.2em] uppercase drop-shadow-md"
              style={{ color: hero?.heroSubtitleColor || "#D4AF37" }}
            >
              {hero?.heroSubtitle || "کلینیک تخصصی و طراحی لبخند"}
            </p>
            <h2
              className="font-morabba text-5xl md:text-7xl lg:text-[6.25rem] font-bold leading-tight drop-shadow-xl"
              style={{ color: hero?.heroTitleColor || "#F8F5EE" }}
            >
              {hero?.heroTitle || "دکتر تواهن"}
            </h2>
            {hero?.heroDescription && (
              <p
                className="mt-6 text-base md:text-xl leading-relaxed font-light drop-shadow-md max-w-2xl"
                style={{
                  color:
                    hero?.heroDescriptionColor || "rgba(248, 245, 238, 0.9)",
                }}
              >
                {hero?.heroDescription}
              </p>
            )}
          </motion.div>

          {hero?.showButton !== false ? (
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="mt-10"
            >
              <Link
                href={hero?.buttonUrl || "/contact"}
                className="group luxury-button inline-flex items-center gap-3.5 rounded-full border border-[#D4AF37]/45 px-8 py-4 text-base md:text-lg font-bold shadow-[0_14px_38px_rgba(0,0,0,0.28)] backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-[#D4AF37]/80 hover:shadow-[0_18px_48px_rgba(212,175,55,0.22)]"
                style={{
                  backgroundColor:
                    hero?.buttonBackgroundColor || "rgba(250,249,245,0.95)",
                  color: hero?.buttonTextColor || "#11100E",
                }}
              >
                <span>{hero?.buttonLabel || "معرفی کلینیک"}</span>
                <ArrowLeft
                  size={20}
                  className="transition-transform duration-300 group-hover:-translate-x-1"
                />
              </Link>
            </motion.div>
          ) : null}
        </div>
      </div>

      {/* Delicate Vertical Gold Scroll Cue */}
      <div className="pointer-events-none absolute inset-x-0 bottom-7 z-30 hidden flex-col items-center gap-2 md:flex">
        <span className="text-[10px] font-bold tracking-[0.22em] text-[#F8F5EE]/65">
          اسکرول کنید
        </span>
        <div className="relative h-10 w-px overflow-hidden bg-white/15">
          <motion.span
            className="absolute inset-x-0 top-0 h-4 bg-gradient-to-b from-transparent via-[#D4AF37] to-transparent"
            animate={
              prefersReducedMotion ? undefined : { y: [-16, 40] }
            }
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </div>
      </div>
    </section>
  );
}
