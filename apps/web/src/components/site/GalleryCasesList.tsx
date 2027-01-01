"use client";

/* eslint-disable @next/next/no-img-element */

import { useMemo, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  type Variants,
} from "framer-motion";
import { Maximize2, Sparkles } from "lucide-react";
import { BeforeAfterSlider } from "@/components/site/BeforeAfterSlider";
import { GalleryCaseModal } from "@/components/site/GalleryCaseModal";
import { getMediaUrl } from "@/lib/cms";
import type { GalleryCase, Service } from "@/types/cms";

type GalleryCasesListProps = {
  cases: GalleryCase[];
};

type GalleryCardProps = {
  item: GalleryCase;
  index: number;
  onSelect: (item: GalleryCase) => void;
};

const getServiceMeta = (
  service?: GalleryCase["service"],
): { id: string; title: string } | null => {
  if (!service || typeof service !== "object") return null;
  const s = service as Service;
  if (!s.id || !s.title) return null;
  return { id: s.id, title: s.title };
};

function GalleryCaseCard({ item, index, onSelect }: GalleryCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  const xPercentage = useMotionValue(0);
  const yPercentage = useMotionValue(0);

  const rotateXTransform = useTransform(yPercentage, [-0.5, 0.5], [5, -5]);
  const rotateYTransform = useTransform(xPercentage, [-0.5, 0.5], [-5, 5]);

  const springConfig = { stiffness: 160, damping: 20, mass: 0.3 };
  const rotateX = useSpring(rotateXTransform, springConfig);
  const rotateY = useSpring(rotateYTransform, springConfig);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (window.matchMedia("(pointer: coarse)").matches || !cardRef.current)
      return;

    const { clientX, clientY } = e;
    const { left, top, width, height } =
      cardRef.current.getBoundingClientRect();

    xPercentage.set((clientX - left) / width - 0.5);
    yPercentage.set((clientY - top) / height - 0.5);
  };

  const mainImageUrl = getMediaUrl(item.mainImage);
  const beforeImageUrl = getMediaUrl(item.beforeImage);
  const afterImageUrl = getMediaUrl(item.afterImage);
  const canShowComparison = Boolean(
    item.patientConsent && beforeImageUrl && afterImageUrl,
  );
  const serviceMeta = getServiceMeta(item.service);

  const entryVariants: Variants = {
    hidden: { opacity: 0, y: 32, scale: 0.97 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: "spring" as const,
        stiffness: 95,
        damping: 16,
        mass: 0.5,
        delay: Math.min(index * 0.04, 0.32),
      },
    },
  };

  const handleCardClick = (e: React.MouseEvent) => {
    const target = e.target as HTMLElement;
    if (target.closest('[data-before-after-slider="true"]')) return;
    onSelect(item);
  };

  return (
    <div className="perspective-[1200px] w-full h-full transform-gpu">
      <motion.article
        ref={cardRef}
        variants={entryVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-20px" }}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => {
          xPercentage.set(0);
          yPercentage.set(0);
        }}
        onClick={handleCardClick}
        whileHover={{ y: -5, transition: { duration: 0.2, ease: "easeOut" } }}
        className="group relative flex flex-col h-full cursor-pointer overflow-hidden rounded-[1.5rem] border border-white/50 backdrop-blur-xl shadow-[0_4px_24px_-4px_rgba(0,0,0,0.02)] preserve-3d transition-shadow duration-300 hover:border-white/80 hover:shadow-[0_16px_36px_-8px_rgba(0,0,0,0.06)] bg-white/40"
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      >
        <div
          className="absolute inset-0 rounded-[1.5rem] opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none z-20"
          style={{
            background:
              "linear-gradient(135deg, rgba(255,255,255,0.25) 0%, transparent 60%)",
          }}
        />

        {/* Visual Frame */}
        <div
          style={{ transform: "translateZ(5px)" }}
          className="relative aspect-[4/3] w-full overflow-hidden bg-neutral-950/5 transform-gpu"
        >
          {canShowComparison ? (
            <div data-before-after-slider="true" className="h-full w-full">
              <BeforeAfterSlider
                beforeSrc={beforeImageUrl}
                afterSrc={afterImageUrl}
                beforeAlt={item.beforeImage?.alt || "تصویر قبل درمان"}
                afterAlt={item.afterImage?.alt || "تصویر بعد درمان"}
                className="h-full w-full rounded-none"
              />
            </div>
          ) : mainImageUrl ? (
            <img
              src={mainImageUrl}
              alt={item.mainImage?.alt || item.title || "نمونه‌کار کلینیک"}
              draggable={false}
              className="h-full w-full select-none object-cover transition-transform duration-700 ease-out group-hover:scale-103"
            />
          ) : (
            <div className="grid h-full place-items-center">
              <Sparkles className="text-neutral-400 opacity-40" size={32} />
            </div>
          )}

          {/* Expand Lightbox Button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onSelect(item);
            }}
            aria-label="بزرگ‌نمایی نمونه‌کار"
            className="absolute bottom-3 left-3 z-30 grid h-9 w-9 place-items-center rounded-full border border-white/40 bg-black/50 text-white backdrop-blur-md transition hover:scale-105 hover:bg-black/75"
          >
            <Maximize2 size={15} />
          </button>
        </div>

        {/* Typography Label Context Container */}
        <div
          dir="rtl"
          style={{ transform: "translateZ(12px)" }}
          className="p-4 flex-1 flex flex-col justify-center text-right transform-gpu"
        >
          {serviceMeta && (
            <span className="mb-1 text-[10px] font-black text-[#9A8463]">
              {serviceMeta.title}
            </span>
          )}
          <h2 className="font-display text-sm font-black leading-snug text-neutral-900 group-hover:text-black transition-colors duration-300">
            {item.title}
          </h2>
          {item.description ? (
            <p className="mt-1.5 line-clamp-2 text-[11px] font-medium leading-relaxed text-neutral-500 opacity-90">
              {item.description}
            </p>
          ) : null}
        </div>
      </motion.article>
    </div>
  );
}

export function GalleryCasesList({ cases }: GalleryCasesListProps) {
  const [selectedServiceId, setSelectedServiceId] = useState<string>("all");
  const [activeCase, setActiveCase] = useState<GalleryCase | null>(null);

  const categories = useMemo(() => {
    const map = new Map<string, { id: string; title: string; count: number }>();
    for (const item of cases) {
      const meta = getServiceMeta(item.service);
      if (!meta) continue;
      const existing = map.get(meta.id);
      if (existing) {
        existing.count += 1;
      } else {
        map.set(meta.id, { ...meta, count: 1 });
      }
    }
    return Array.from(map.values());
  }, [cases]);

  const filteredCases = useMemo(() => {
    if (selectedServiceId === "all") return cases;
    return cases.filter(
      (item) => getServiceMeta(item.service)?.id === selectedServiceId,
    );
  }, [cases, selectedServiceId]);

  if (cases.length === 0) {
    return (
      <div
        className="rounded-[1.5rem] border border-white/40 p-12 text-center backdrop-blur-xl bg-white/30"
        dir="rtl"
      >
        <h2 className="font-display text-xl font-black text-neutral-900">
          نمونه‌کاری یافت نشد
        </h2>
      </div>
    );
  }

  return (
    <div dir="rtl">
      {categories.length > 0 && (
        <div className="mb-8 flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => setSelectedServiceId("all")}
            className={`rounded-full px-5 py-2.5 text-xs font-black transition ${
              selectedServiceId === "all"
                ? "bg-[#11100E] text-[#F9F5ED] shadow-md"
                : "border border-[#B5A58B]/30 bg-white/60 text-[#5E554A] hover:bg-white"
            }`}
          >
            همه نمونه‌کارها ({cases.length})
          </button>

          {categories.map((cat) => {
            const active = selectedServiceId === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedServiceId(cat.id)}
                className={`rounded-full px-5 py-2.5 text-xs font-black transition ${
                  active
                    ? "bg-[#11100E] text-[#F9F5ED] shadow-md"
                    : "border border-[#B5A58B]/30 bg-white/60 text-[#5E554A] hover:bg-white"
                }`}
              >
                {cat.title} ({cat.count})
              </button>
            );
          })}
        </div>
      )}

      <div
        style={{ perspective: "1200px", transformStyle: "preserve-3d" }}
        className="transform-gpu"
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 items-stretch">
          {filteredCases.map((item, index) => (
            <GalleryCaseCard
              key={item.id}
              item={item}
              index={index}
              onSelect={setActiveCase}
            />
          ))}
        </div>
      </div>

      <GalleryCaseModal
        item={activeCase}
        onClose={() => setActiveCase(null)}
      />
    </div>
  );
}
