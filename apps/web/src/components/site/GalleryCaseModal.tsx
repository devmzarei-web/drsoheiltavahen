"use client";

/* eslint-disable @next/next/no-img-element */

import { useEffect, useRef } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, Phone, Sparkles, X } from "lucide-react";
import { BeforeAfterSlider } from "@/components/site/BeforeAfterSlider";
import { getMediaUrl } from "@/lib/cms";
import type { GalleryCase, Service } from "@/types/cms";

type GalleryCaseModalProps = {
  item: GalleryCase | null;
  onClose: () => void;
};

export function GalleryCaseModal({ item, onClose }: GalleryCaseModalProps) {
  const prefersReducedMotion = useReducedMotion();
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!item) return;

    const previousOverflow = document.body.style.overflow;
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
    };
  }, [item, onClose]);

  const mainImageUrl = getMediaUrl(item?.mainImage);
  const beforeImageUrl = getMediaUrl(item?.beforeImage);
  const afterImageUrl = getMediaUrl(item?.afterImage);
  const canShowComparison = Boolean(
    item?.patientConsent && beforeImageUrl && afterImageUrl,
  );

  const serviceObj: Service | null =
    item?.service && typeof item.service === "object" ? item.service : null;
  const serviceHref =
    serviceObj?.slug && !serviceObj.slug.startsWith("inline-")
      ? `/services/${serviceObj.slug}`
      : null;

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="gallery-modal-title"
          dir="rtl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-3 sm:p-6 backdrop-blur-md"
        >
          <motion.div
            initial={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 22, scale: 0.97 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 16, scale: 0.97 }
            }
            transition={{
              duration: prefersReducedMotion ? 0 : 0.3,
              ease: [0.22, 1, 0.36, 1],
            }}
            onClick={(event) => event.stopPropagation()}
            data-lenis-prevent
            className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-[2rem] border border-[#B5A58B]/35 bg-[#F9F5ED] text-[#11100E] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-4 border-b border-[#B5A58B]/20 bg-[#FFF8EF] px-6 py-4 sm:px-8">
              <div className="flex items-center gap-3 min-w-0">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-[#B5A58B]/30 bg-[#B5A58B]/15 text-[#B5A58B]">
                  <Sparkles size={18} />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-black tracking-wide text-[#9A8463] truncate">
                    {serviceObj?.title || "نمونه‌کار کلینیک دکتر تواهن"}
                  </p>
                  <h2
                    id="gallery-modal-title"
                    className="font-display text-lg sm:text-2xl font-black text-[#11100E] truncate"
                  >
                    {item.title}
                  </h2>
                </div>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="بستن پنجره"
                className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-[#B5A58B]/30 bg-[#F9F5ED] text-[#11100E] transition hover:scale-105"
              >
                <X size={18} />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-6 sm:px-8 sm:py-8">
              <div className="w-full overflow-hidden rounded-[1.5rem] bg-neutral-950/5 shadow-lg ring-1 ring-black/10">
                {canShowComparison ? (
                  <BeforeAfterSlider
                    beforeSrc={beforeImageUrl}
                    afterSrc={afterImageUrl}
                    beforeAlt={item.beforeImage?.alt || "تصویر قبل درمان"}
                    afterAlt={item.afterImage?.alt || "تصویر بعد درمان"}
                    className="aspect-[16/10] w-full rounded-none"
                  />
                ) : mainImageUrl ? (
                  <img
                    src={mainImageUrl}
                    alt={item.mainImage?.alt || item.title || "نمونه‌کار کلینیک"}
                    className="max-h-[58vh] w-full object-cover"
                  />
                ) : null}
              </div>

              {canShowComparison && (
                <p className="mt-3 text-center text-xs font-bold text-[#7E6A52]">
                  خط وسط تصویر را به چپ و راست بکشید تا قبل و بعد درمان را مقایسه کنید.
                </p>
              )}

              {item.description && (
                <div className="mt-6 rounded-[1.5rem] border border-[#B5A58B]/20 bg-[#FFF8EF] p-6 text-right">
                  <p className="mb-2 text-xs font-black text-[#9A8463]">
                    توضیحات درمان
                  </p>
                  <p className="whitespace-pre-line text-sm sm:text-base font-medium leading-8 text-[#5E554A]">
                    {item.description}
                  </p>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#B5A58B]/20 bg-[#FFF8EF] px-6 py-4 sm:px-8">
              {serviceHref ? (
                <Link
                  href={serviceHref}
                  onClick={onClose}
                  className="inline-flex items-center gap-2 rounded-full border border-[#11100E]/15 bg-[#F9F5ED] px-5 py-2.5 text-xs font-bold text-[#11100E] transition hover:bg-[#DBCFB6]/40"
                >
                  مشاهده جزئیات {serviceObj?.title}
                  <ArrowLeft size={14} />
                </Link>
              ) : (
                <p className="text-xs font-bold text-[#7E6A52]">
                  برای مشاوره درباره درمان مشابه با ما در تماس باشید.
                </p>
              )}

              <Link
                href="/contact"
                onClick={onClose}
                className="luxury-button inline-flex items-center gap-2 rounded-full bg-[#11100E] px-6 py-3 text-xs sm:text-sm font-black text-[#F9F5ED] shadow-md"
              >
                <Phone size={15} />
                تماس با کلینیک
                <ArrowLeft size={15} />
              </Link>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
