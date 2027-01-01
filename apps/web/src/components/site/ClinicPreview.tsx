"use client";

/* eslint-disable @next/next/no-img-element */

import Link from "next/link";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { useRef, useState } from "react";
import { getMediaUrl } from "@/lib/cms";
import { getHomeSectionStyle } from "@/lib/home-section-style";
import type { HomeTextSection, Page } from "@/types/cms";
import { Reveal } from "./Reveal";

type ClinicPreviewProps = {
  page?: Page;
  section?: HomeTextSection;
};

export function ClinicPreview({ page, section }: ClinicPreviewProps) {
  const firstSection = page?.sections?.[0];
  const imageUrl = getMediaUrl(section?.image);

  const textColor = section?.textColor || "var(--color-text)";
  const mutedColor = section?.mutedTextColor || "var(--color-muted)";
  const accentColor = section?.accentColor || "var(--color-primary)";
  const buttonBg = section?.buttonBackgroundColor || "var(--color-primary)";
  const buttonText = section?.buttonTextColor || "#ffffff";

  // Ref and State for 3D Interaction Engine
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  // Tracking raw percentages (-0.5 to 0.5) inside the container element bounds
  const xPercentage = useMotionValue(0);
  const yPercentage = useMotionValue(0);

  // Mapping mouse percentages to smooth degrees of rotation limits
  const rotateXTransform = useTransform(yPercentage, [-0.5, 0.5], [6, -6]);
  const rotateYTransform = useTransform(xPercentage, [-0.5, 0.5], [-6, 6]);

  const springConfig = { stiffness: 180, damping: 20, mass: 0.35 };
  const rotateX = useSpring(rotateXTransform, springConfig);
  const rotateY = useSpring(rotateYTransform, springConfig);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!cardRef.current) return;
    const { clientX, clientY } = e;
    const { left, top, width, height } =
      cardRef.current.getBoundingClientRect();

    // Normalize position metrics from -0.5 directly to 0.5
    const relativeX = (clientX - left) / width - 0.5;
    const relativeY = (clientY - top) / height - 0.5;

    xPercentage.set(relativeX);
    yPercentage.set(relativeY);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    xPercentage.set(0);
    yPercentage.set(0);
  };

  return (
    <section
      className="section-lively py-12 container-soft relative overflow-hidden"
      style={getHomeSectionStyle(section)}
    >
      {/* Ambient background light orbs */}
      <div className="floating-orb w-64 h-64 bg-[var(--color-primary)]/15 top-10 left-10" />
      <div className="floating-orb w-80 h-80 bg-[var(--color-secondary)]/15 bottom-10 right-10" style={{ animationDelay: "-6s", animationDuration: "24s" }} />

      <div className="relative z-10 grid gap-6 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
        <Reveal direction="right" className="order-2 lg:order-1">
          <div>
            <p
              className="mb-2 text-sm font-black"
              style={{ color: accentColor }}
            >
              {section?.eyebrow || "معرفی دکتر"}
            </p>

            <h2
              className="font-display text-3xl font-black leading-[1.3] md:text-5xl"
              style={{ color: textColor }}
            >
              {section?.title ||
                page?.hero?.title ||
                page?.title ||
                "تجربه‌ای آرام، حرفه‌ای و دقیق در مسیر درمان"}
            </h2>

            <p
              className="mt-4 leading-8 text-justify-fa"
              style={{ color: mutedColor }}
            >
              {section?.description ||
                page?.hero?.subtitle ||
                firstSection?.description ||
                "درمان دقیق، طراحی لبخند طبیعی و برنامه‌ریزی شخصی‌سازی‌شده، محور رویکرد دکتر سهیل تواهن است."}
            </p>

            <Link
              href={section?.buttonUrl || "/clinic"}
              className="mt-6 inline-flex items-center gap-2 rounded-full px-6 py-4 text-sm font-black shadow-lg shadow-black/10 transition hover:-translate-y-1 shimmer-sweep-btn"
              style={{ backgroundColor: buttonBg, color: buttonText }}
            >
              {section?.buttonLabel || "بیشتر درباره کلینیک"}
              <ArrowLeft size={18} />
            </Link>
          </div>
        </Reveal>

        <Reveal direction="left" className="order-1 lg:order-2 flex justify-center lg:justify-end">
          <div className="perspective-[1000px] w-full max-w-lg preserve-3d">
            <motion.div
              ref={cardRef}
              onMouseMove={handleMouseMove}
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={handleMouseLeave}
              className="relative w-full overflow-hidden rounded-[2.4rem] shadow-2xl shadow-black/10 preserve-3d"
              style={{
                backgroundColor:
                  section?.cardBackgroundColor || "var(--color-background)",
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
              }}
            >
              {imageUrl ? (
                <img
                  src={imageUrl}
                  alt={section?.imageAlt || "دکتر سهیل تواهن"}
                  className="aspect-[4/3] w-full object-cover select-none transition-transform duration-500 ease-out"
                  style={{
                    transform: isHovered
                      ? "scale(1.04) translateZ(20px)"
                      : "scale(1) translateZ(0px)",
                  }}
                />
              ) : (
                <div className="aspect-[4/3] bg-gradient-to-br from-black/5 to-white/20" />
              )}
            </motion.div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
