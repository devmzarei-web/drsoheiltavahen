"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, CalendarDays, Sparkles, X } from "lucide-react";
import { getMediaUrl } from "@/lib/cms";
import type { Article, PatientTestimonial } from "@/types/cms";
import { ArticleBlocksRenderer } from "./ArticleBlocksRenderer";

type TestimonialStoryModalProps = {
  testimonial: PatientTestimonial | null;
  onClose: () => void;
};

const getMaskedPreviewUrl = (rawVideoUrl: string): string => {
  if (!rawVideoUrl) return "";
  const filename = rawVideoUrl.substring(rawVideoUrl.lastIndexOf("/") + 1);
  const cleanFilename = filename.split("?")[0];
  if (!cleanFilename.endsWith(".mp4")) return rawVideoUrl;
  const filenameWithoutExt = cleanFilename.slice(0, -4);
  return `/assets/previews/${filenameWithoutExt}.txt`;
};

export function TestimonialStoryModal({
  testimonial,
  onClose,
}: TestimonialStoryModalProps) {
  const prefersReducedMotion = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!testimonial) return;

    const previousOverflow = document.body.style.overflow;
    const videoEl = videoRef.current;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      if (videoEl) {
        videoEl.pause();
      }
    };
  }, [testimonial, onClose]);

  const linkedArticle: Article | null =
    testimonial?.linkedArticle && typeof testimonial.linkedArticle === "object"
      ? testimonial.linkedArticle
      : null;

  const rawVideoUrl = getMediaUrl(testimonial?.video);
  const videoSrc = getMaskedPreviewUrl(rawVideoUrl);
  const posterSrc = getMediaUrl(testimonial?.coverImage);

  const bgColor = linkedArticle?.visual?.backgroundColor || "#F9F5ED";
  const surfaceColor = linkedArticle?.visual?.surfaceColor || "#FFF8EF";
  const textColor = linkedArticle?.visual?.textColor || "#11100E";
  const mutedTextColor = linkedArticle?.visual?.mutedTextColor || "#6E6259";
  const accentColor =
    linkedArticle?.visual?.accentColor ||
    testimonial?.visual?.accentColor ||
    "#B89C82";

  const hasStoryBlocks = Boolean(
    linkedArticle?.articleBlocks && linkedArticle.articleBlocks.length > 0,
  );

  return (
    <AnimatePresence>
      {testimonial && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="testimonial-modal-title"
          dir="rtl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.24 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-3 sm:p-6 backdrop-blur-md"
        >
          <motion.div
            initial={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 24, scale: 0.97 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 18, scale: 0.97 }
            }
            transition={{
              duration: prefersReducedMotion ? 0 : 0.32,
              ease: [0.22, 1, 0.36, 1],
            }}
            onClick={(event) => event.stopPropagation()}
            data-lenis-prevent
            className="relative flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-[2rem] border shadow-2xl"
            style={{
              backgroundColor: bgColor,
              color: textColor,
              borderColor: `color-mix(in srgb, ${accentColor} 32%, transparent)`,
            }}
          >
            {/* Top Header Bar */}
            <div
              className="flex items-center justify-between gap-4 border-b px-6 py-4 sm:px-8"
              style={{
                backgroundColor: surfaceColor,
                borderColor: `color-mix(in srgb, ${accentColor} 20%, transparent)`,
              }}
            >
              <div className="flex items-center gap-3 min-w-0">
                <span
                  className="grid h-10 w-10 shrink-0 place-items-center rounded-full border"
                  style={{
                    backgroundColor: `color-mix(in srgb, ${accentColor} 16%, transparent)`,
                    borderColor: `color-mix(in srgb, ${accentColor} 30%, transparent)`,
                    color: accentColor,
                  }}
                >
                  <Sparkles size={18} />
                </span>
                <div className="min-w-0">
                  <p
                    className="text-xs font-black tracking-wide truncate"
                    style={{ color: accentColor }}
                  >
                    {linkedArticle?.hero?.eyebrow ||
                      testimonial.treatmentTitle ||
                      "داستان درمان بیمار"}
                  </p>
                  <h2
                    id="testimonial-modal-title"
                    className="font-display text-lg sm:text-2xl font-black truncate"
                    style={{ color: textColor }}
                  >
                    {linkedArticle?.hero?.title ||
                      linkedArticle?.title ||
                      testimonial.fullName ||
                      "تجربه بیمار دکتر سهیل تواهن"}
                  </h2>
                </div>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="بستن پنجره"
                className="grid h-10 w-10 shrink-0 place-items-center rounded-full border transition hover:scale-105"
                style={{
                  backgroundColor: bgColor,
                  borderColor: `color-mix(in srgb, ${accentColor} 28%, transparent)`,
                  color: textColor,
                }}
              >
                <X size={18} />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto px-6 py-6 sm:px-8 sm:py-8">
              <div className="grid gap-8 lg:grid-cols-[280px_1fr] lg:items-start">
                {/* Vertical Video Column */}
                <div className="mx-auto w-full max-w-[280px]">
                  <div className="relative aspect-[9/16] w-full overflow-hidden rounded-[1.5rem] bg-neutral-950 shadow-xl ring-1 ring-black/10">
                    {videoSrc ? (
                      <video
                        ref={videoRef}
                        src={videoSrc}
                        poster={posterSrc || undefined}
                        controls
                        playsInline
                        autoPlay
                        controlsList="nodownload noremoteplayback"
                        onContextMenu={(event) => event.preventDefault()}
                        className="h-full w-full object-cover"
                      />
                    ) : posterSrc ? (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img
                        src={posterSrc}
                        alt={testimonial.fullName || "تجربه بیمار"}
                        className="h-full w-full object-cover"
                      />
                    ) : null}
                  </div>
                </div>

                {/* Story Intro & Details Column */}
                <div className="flex flex-col gap-6 text-right">
                  <div
                    className="rounded-[1.5rem] border p-6"
                    style={{
                      backgroundColor: surfaceColor,
                      borderColor: `color-mix(in srgb, ${accentColor} 20%, transparent)`,
                    }}
                  >
                    {testimonial.fullName && (
                      <p
                        className="font-display text-xl font-black mb-1"
                        style={{ color: textColor }}
                      >
                        {testimonial.fullName}
                      </p>
                    )}
                    {testimonial.treatmentTitle && (
                      <p
                        className="text-xs font-bold mb-3"
                        style={{ color: accentColor }}
                      >
                        {testimonial.treatmentTitle}
                      </p>
                    )}
                    <p
                      className="text-sm sm:text-base font-medium leading-8"
                      style={{ color: mutedTextColor }}
                    >
                      {linkedArticle?.hero?.subtitle ||
                        testimonial.shortSummary ||
                        "تجربه واقعی یکی از مراجعه‌کنندگان کلینیک تخصصی دکتر سهیل تواهن."}
                    </p>
                  </div>

                  {hasStoryBlocks && linkedArticle?.articleBlocks && (
                    <ArticleBlocksRenderer
                      blocks={linkedArticle.articleBlocks}
                      compact
                      palette={{
                        backgroundColor: bgColor,
                        surfaceColor,
                        textColor,
                        mutedTextColor,
                        accentColor,
                      }}
                    />
                  )}
                </div>
              </div>
            </div>

            {/* Footer CTA Bar */}
            <div
              className="flex flex-wrap items-center justify-between gap-4 border-t px-6 py-4 sm:px-8"
              style={{
                backgroundColor: surfaceColor,
                borderColor: `color-mix(in srgb, ${accentColor} 20%, transparent)`,
              }}
            >
              <p
                className="text-xs sm:text-sm font-bold"
                style={{ color: mutedTextColor }}
              >
                برای دریافت مشاوره تخصصی یا رزرو نوبت، همین حالا اقدام کنید.
              </p>
              <div className="flex items-center gap-3">
                <Link
                  href="/appointment"
                  onClick={onClose}
                  className="luxury-button inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs sm:text-sm font-black shadow-md"
                  style={{
                    backgroundColor: textColor,
                    color: bgColor,
                  }}
                >
                  <CalendarDays size={16} />
                  رزرو نوبت مشاوره
                  <ArrowLeft size={15} />
                </Link>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
