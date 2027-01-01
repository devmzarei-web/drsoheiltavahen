"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { getMediaUrl } from "@/lib/cms";
import type { Homepage } from "@/types/cms";

// Extend the Hero type to include our newly added CMS fields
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
  const desktopImage = getMediaUrl(hero?.imageDesktop);
  const mobileImage = getMediaUrl(hero?.imageMobile);

  // Mouse Parallax values
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width);
    mouseY.set((e.clientY - rect.top) / rect.height);
  };

  const smoothOptions = { stiffness: 40, damping: 30, mass: 0.5 };
  const smoothX = useSpring(mouseX, smoothOptions);
  const smoothY = useSpring(mouseY, smoothOptions);

  // Background Image Movement (moves slightly opposite to mouse)
  const bgX = useTransform(smoothX, [0, 1], ["2%", "-2%"]);
  const bgY = useTransform(smoothY, [0, 1], ["2%", "-2%"]);

  return (
    <section
      className="relative min-h-screen overflow-hidden bg-[#050505]"
      onMouseMove={handleMouseMove}
    >
      <h1 className="sr-only">
        {hero?.hiddenH1 ||
          "دکتر سهیل تواهن، دندانپزشک زیبایی و بازسازی کامل دهان در آبادان"}
      </h1>

      {/* Layer 1: Base Image (with mouse parallax) */}
      <motion.div
        className="absolute inset-[-5%] z-0"
        style={{ x: bgX, y: bgY }}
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

      {/* Layer 2: Subtle Ambient Lighting (Reduced Shadows) */}
      <div className="absolute inset-0 z-10 bg-black/20 pointer-events-none" />
      <div className="absolute inset-0 z-10 bg-gradient-to-l from-black/40 via-transparent to-transparent pointer-events-none" />

      {/* Layer 3: Interactive UI / Typography (Aligned to the Right for RTL, given more room) */}
      <div className="container-soft relative z-30 flex min-h-screen items-start pt-24 md:items-center md:justify-start md:pt-32 md:pb-14 lg:px-24">
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto md:mx-0">
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="flex flex-col items-center"
          >
            <p 
              className="mb-4 font-display text-xl md:text-2xl font-bold tracking-[0.2em] uppercase drop-shadow-md"
              style={{ color: hero?.heroSubtitleColor || "#D4AF37" }}
            >
              {hero?.heroSubtitle || "کلینیک تخصصی و طراحی لبخند"}
            </p>
            <h2 
              className="font-morabba text-5xl md:text-7xl lg:text-[6.5rem] font-bold leading-tight drop-shadow-xl"
              style={{ color: hero?.heroTitleColor || "#F8F5EE" }}
            >
              {hero?.heroTitle || "دکتر تواهن"}
            </h2>
            {hero?.heroDescription && (
              <p 
                className="mt-6 text-lg md:text-xl leading-relaxed font-light drop-shadow-md max-w-2xl"
                style={{ color: hero?.heroDescriptionColor || "rgba(248, 245, 238, 0.9)" }}
              >
                {hero?.heroDescription}
              </p>
            )}
          </motion.div>

          {hero?.showButton !== false ? (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="mt-12"
            >
              <Link
                href={hero?.buttonUrl || "/clinic"}
                className="inline-flex items-center gap-4 rounded-full px-10 py-5 text-lg font-bold shadow-[0_10px_30px_rgba(0,0,0,0.2)] ring-1 ring-white/30 backdrop-blur-md transition duration-500 hover:-translate-y-2 hover:shadow-[0_20px_50px_rgba(212,175,55,0.2)]"
                style={{
                  backgroundColor: hero?.buttonBackgroundColor || "rgba(250,249,245,0.95)",
                  color: hero?.buttonTextColor || "#111",
                }}
              >
                {hero?.buttonLabel || "معرفی کلینیک"}
                <ArrowLeft size={24} />
              </Link>
            </motion.div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
