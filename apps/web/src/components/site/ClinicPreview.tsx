"use client";

/* eslint-disable @next/next/no-img-element */

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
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

  return (
    <section
      id="full-mouth-reconstruction"
      className="section-lively py-14 md:py-16 container-soft relative overflow-hidden"
      style={getHomeSectionStyle(section)}
    >
      <div className="relative z-10 grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
        <Reveal direction="right" className="order-2 lg:order-1">
          <div>
            <p
              className="mb-2 text-xs font-black tracking-wider"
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
              href={section?.buttonUrl || "/contact"}
              className="group luxury-button mt-7 inline-flex items-center gap-2.5 rounded-full px-7 py-4 text-sm font-black shadow-lg shadow-black/10 transition hover:-translate-y-0.5"
              style={{ backgroundColor: buttonBg, color: buttonText }}
            >
              <span>{section?.buttonLabel || "بیشتر درباره کلینیک"}</span>
              <ArrowLeft
                size={18}
                className="transition-transform duration-300 group-hover:-translate-x-1"
              />
            </Link>
          </div>
        </Reveal>

        <Reveal
          direction="left"
          className="order-1 lg:order-2 flex justify-center lg:justify-end"
        >
          <div className="group relative w-full max-w-lg overflow-hidden rounded-[2.2rem] border border-[#B5A58B]/25 shadow-[0_24px_70px_rgba(0,0,0,0.12)] transition-all duration-500 hover:-translate-y-1 hover:border-[#B5A58B]/55 hover:shadow-[0_30px_85px_rgba(0,0,0,0.16)]">
            <div
              style={{
                backgroundColor:
                  section?.cardBackgroundColor || "var(--color-background)",
              }}
            >
              {imageUrl ? (
                <img
                  src={imageUrl}
                  alt={section?.imageAlt || "دکتر سهیل تواهن"}
                  className="aspect-[4/3] w-full object-cover select-none transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                />
              ) : (
                <div className="aspect-[4/3] bg-gradient-to-br from-black/5 to-white/20" />
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
