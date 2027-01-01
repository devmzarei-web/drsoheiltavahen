"use client";

import Link from "next/link";
import { ArrowLeft, HelpCircle } from "lucide-react";
import { motion, Variants } from "framer-motion";
import { getHomeSectionStyle } from "@/lib/home-section-style";
import type { FAQ, HomeTextSection } from "@/types/cms";
import { Reveal } from "./Reveal";

type FAQPreviewProps = {
  faqs?: FAQ[];
  section?: HomeTextSection;
};

type FAQCardProps = {
  faq: FAQ;
  textColor: string;
  mutedColor: string;
  accentColor: string;
  index: number;
};

function FAQCard({
  faq,
  textColor,
  mutedColor,
  accentColor,
  index,
}: FAQCardProps) {
  // 3D cascading entry animation
  const cardVariants: Variants = {
    hidden: {
      opacity: 0,
      y: 40,
      rotateX: 25,
      scale: 0.95,
      transformOrigin: "top center",
    },
    visible: {
      opacity: 1,
      y: 0,
      rotateX: 0,
      scale: 1,
      transition: {
        type: "spring" as const,
        stiffness: 100,
        damping: 18,
        mass: 0.6,
        delay: index * 0.06,
      },
    },
  };

  return (
    <motion.article
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-20px" }}
      whileHover={{
        y: -6,
        rotateX: -3,
        rotateY: 1.5,
        z: 15,
        transition: { duration: 0.25, ease: "easeOut" },
      }}
      className="group relative w-full h-full rounded-[1.25rem] border border-white/40 p-5 shadow-[0_4px_24px_-4px_rgba(0,0,0,0.02)] transition-colors duration-300 hover:border-white/80 hover:shadow-[0_16px_36px_-8px_rgba(0,0,0,0.05)] preserve-3d transform-gpu"
      style={{
        background:
          "linear-gradient(135deg, rgba(255,255,255,0.5) 0%, rgba(255,255,255,0.2) 100%)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
      }}
    >
      {/* Premium Specular Glare Reflection Layer */}
      <div
        className="absolute inset-0 rounded-[1.25rem] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background:
            "linear-gradient(135deg, rgba(255,255,255,0.3) 0%, transparent 60%)",
        }}
      />

      <div
        className="flex flex-col gap-2 text-right transform-gpu"
        style={{ transform: "translateZ(12px)" }}
      >
        <div className="flex items-start gap-2 pr-1">
          <span
            className="mt-1 shrink-0 opacity-20 transition-all duration-300 group-hover:opacity-50 group-hover:scale-105"
            style={{ color: accentColor }}
          >
            <HelpCircle size={13} strokeWidth={2.5} />
          </span>
          <h3
            className="font-display text-xs font-black leading-snug"
            style={{ color: textColor }}
          >
            {faq.question}
          </h3>
        </div>

        <p
          className="mt-1 text-[11px] font-medium leading-relaxed antialiased opacity-85"
          style={{ color: mutedColor }}
        >
          {faq.answer}
        </p>
      </div>
    </motion.article>
  );
}

export function FAQPreview({ faqs = [], section }: FAQPreviewProps) {
  const textColor = section?.textColor || "#000000";
  const mutedColor = section?.mutedTextColor || "#5e554a";
  const accentColor = section?.accentColor || "#B5A58B";
  const buttonBg = section?.buttonBackgroundColor || "#000000";
  const buttonText = section?.buttonTextColor || "#ffffff";

  return (
    <section
      className="relative overflow-hidden py-12 md:py-16"
      style={getHomeSectionStyle(section)}
    >
      {/* Structural Micro-Mesh Background Grid */}
      <div
        className="absolute inset-0 z-0 opacity-[0.02] pointer-events-none mix-blend-overlay"
        style={{
          backgroundImage: `
            linear-gradient(to right, ${textColor} 1px, transparent 1px),
            linear-gradient(to bottom, ${textColor} 1px, transparent 1px)
          `,
          backgroundSize: "32px 32px",
        }}
      />

      {/* Ambient Light Orbs */}
      <div
        className="absolute -top-20 left-[-5%] z-0 h-80 w-80 rounded-full blur-[100px] pointer-events-none opacity-30"
        style={{
          background: `radial-gradient(circle, ${accentColor}44 0%, transparent 75%)`,
        }}
      />
      <div
        className="absolute -bottom-20 right-[-5%] z-0 h-96 w-96 rounded-full blur-[120px] pointer-events-none opacity-25"
        style={{
          background: `radial-gradient(circle, ${accentColor}33 0%, transparent 75%)`,
        }}
      />

      <div className="container-soft relative z-10 max-w-7xl">
        <Reveal>
          <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="text-right">
              <p
                className="mb-1 text-[11px] font-black uppercase tracking-wider"
                style={{ color: accentColor }}
              >
                {section?.eyebrow || "سوالات پرتکرار"}
              </p>

              <h2
                className="font-display text-xl font-black tracking-tight leading-none md:text-3xl"
                style={{ color: textColor }}
              >
                {section?.title || "پاسخ‌های کوتاه و کاربردی"}
              </h2>

              {section?.description ? (
                <p
                  className="mt-2 max-w-xl text-xs font-medium leading-relaxed opacity-80"
                  style={{ color: mutedColor }}
                >
                  {section.description}
                </p>
              ) : null}
            </div>

            <Link
              href={section?.buttonUrl || "/faqs"}
              className="inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold shadow-md shadow-black/5 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] hover:-translate-y-0.5 self-start md:self-auto"
              style={{ backgroundColor: buttonBg, color: buttonText }}
            >
              {section?.buttonLabel || "همه سوالات"}
              <ArrowLeft size={13} />
            </Link>
          </div>
        </Reveal>

        {/* 3D Viewport layout envelope - Horizontal Tree Structure */}
        <div className="relative mt-12 overflow-x-auto pb-12 pt-16 scrollbar-hide hide-scrollbar">
          <div
            className="relative flex min-w-max items-center px-4"
            style={{ perspective: "1200px", transformStyle: "preserve-3d" }}
          >
            {/* Central Timeline "Trunk" */}
            <div
              className="absolute left-0 right-0 top-1/2 h-[2px] -translate-y-1/2"
              style={{
                background: `linear-gradient(90deg, transparent, ${accentColor} 10%, ${accentColor} 90%, transparent)`,
                opacity: 0.3,
              }}
            />

            {/* Glowing orb moving along the trunk (Optional touch) */}
            <motion.div
              className="absolute left-0 top-1/2 h-2 w-12 -translate-y-1/2 rounded-full blur-[2px]"
              style={{ background: accentColor }}
              animate={{ left: ["0%", "100%", "0%"] }}
              transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
            />

            <div className="flex gap-16 px-12">
              {faqs.slice(0, 6).map((faq, index) => {
                const isTop = index % 2 === 0;
                return (
                  <div key={faq.id} className="relative flex w-[300px] flex-col items-center">
                    {/* The Branch Connecting Line */}
                    <div
                      className={`absolute left-1/2 w-[2px] -translate-x-1/2 bg-gradient-to-b ${
                        isTop ? "bottom-0 h-12" : "top-0 h-12"
                      }`}
                      style={{
                        backgroundImage: isTop
                          ? `linear-gradient(to bottom, transparent, ${accentColor})`
                          : `linear-gradient(to top, transparent, ${accentColor})`,
                        opacity: 0.4,
                      }}
                    />

                    {/* The Branch Node / Dot */}
                    <div
                      className={`absolute left-1/2 h-3 w-3 -translate-x-1/2 rounded-full border-2 border-white/50 shadow-[0_0_10px_rgba(255,255,255,0.5)] ${
                        isTop ? "bottom-[-6px]" : "top-[-6px]"
                      }`}
                      style={{ backgroundColor: accentColor }}
                    />

                    {/* The FAQ Card */}
                    <div
                      className={`w-full ${
                        isTop ? "mb-12 origin-bottom" : "mt-12 origin-top"
                      }`}
                    >
                      <FAQCard
                        faq={faq}
                        textColor={textColor}
                        mutedColor={mutedColor}
                        accentColor={accentColor}
                        index={index}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
