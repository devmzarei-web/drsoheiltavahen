"use client";

import { useState, useRef } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  Variants,
} from "framer-motion";
import { Sparkles } from "lucide-react";
import { BeforeAfterSlider } from "@/components/site/BeforeAfterSlider";
import { getMediaUrl } from "@/lib/cms";
import type { GalleryCase } from "@/types/cms";

type GalleryCasesListProps = {
  cases: GalleryCase[];
};

type GalleryCardProps = {
  item: GalleryCase;
  index: number;
};

function GalleryCaseCard({ item, index }: GalleryCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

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

  const entryVariants: Variants = {
    hidden: { opacity: 0, y: 40, rotateX: 20, scale: 0.96 },
    visible: {
      opacity: 1,
      y: 0,
      rotateX: 0,
      scale: 1,
      transition: {
        type: "spring" as const,
        stiffness: 95,
        damping: 16,
        mass: 0.5,
        delay: Math.min(index * 0.05, 0.4),
      },
    },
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
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => {
          setIsHovered(false);
          xPercentage.set(0);
          yPercentage.set(0);
        }}
        whileHover={{ y: -5, transition: { duration: 0.2, ease: "easeOut" } }}
        className="group relative flex flex-col h-full overflow-hidden rounded-[1.5rem] border border-white/50 backdrop-blur-xl shadow-[0_4px_24px_-4px_rgba(0,0,0,0.02)] preserve-3d transition-shadow duration-300 hover:border-white/80 hover:shadow-[0_16px_36px_-8px_rgba(0,0,0,0.06)] bg-white/40"
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      >
        {/* Mirror Light Glare Highlight Overlay */}
        <div
          className="absolute inset-0 rounded-[1.5rem] opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none z-20"
          style={{
            background:
              "linear-gradient(135deg, rgba(255,255,255,0.25) 0%, transparent 60%)",
          }}
        />

        {/* Compressed Visual Image Frame */}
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
        </div>

        {/* Typography Label Context Container */}
        <div
          dir="rtl"
          style={{ transform: "translateZ(12px)" }}
          className="p-4 flex-1 flex flex-col justify-center text-right transform-gpu"
        >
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

export function GalleryCasesList({
  cases,
}: Omit<GalleryCasesListProps, "services">) {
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
    <div
      style={{ perspective: "1200px", transformStyle: "preserve-3d" }}
      className="transform-gpu"
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 items-stretch">
        {cases.map((item, index) => (
          <GalleryCaseCard key={item.id} item={item} index={index} />
        ))}
      </div>
    </div>
  );
}
