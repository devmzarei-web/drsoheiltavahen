"use client";

/* eslint-disable @next/next/no-img-element */

import Link from "next/link";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowLeft, ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { BeforeAfterSlider } from "@/components/site/BeforeAfterSlider";
import { GalleryCaseModal } from "@/components/site/GalleryCaseModal";
import { getMediaUrl } from "@/lib/cms";
import { getHomeSectionStyle } from "@/lib/home-section-style";
import type { GalleryCase, HomeTextSection } from "@/types/cms";
import { Reveal } from "./Reveal";

type GalleryPreviewProps = {
  cases?: GalleryCase[];
  section?: HomeTextSection;
};

type GalleryCardProps = {
  item: GalleryCase;
  textColor: string;
  mutedColor: string;
  cardBg: string;
  onSelect: (item: GalleryCase) => void;
  wasDraggingRef: React.MutableRefObject<boolean>;
};

// Reusable 3D structural engine to match the precise card behaviors across your sections
function TiltCard({
  children,
  cardBg,
}: {
  children: React.ReactNode;
  cardBg: string;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const xPercentage = useMotionValue(0);
  const yPercentage = useMotionValue(0);

  const rotateXTransform = useTransform(yPercentage, [-0.5, 0.5], [6, -6]);
  const rotateYTransform = useTransform(xPercentage, [-0.5, 0.5], [-6, 6]);

  const springConfig = { stiffness: 180, damping: 22, mass: 0.3 };
  const rotateX = useSpring(rotateXTransform, springConfig);
  const rotateY = useSpring(rotateYTransform, springConfig);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    if (!cardRef.current) return;

    const { clientX, clientY } = e;
    const { left, top, width, height } =
      cardRef.current.getBoundingClientRect();

    const relativeX = (clientX - left) / width - 0.5;
    const relativeY = (clientY - top) / height - 0.5;

    xPercentage.set(relativeX);
    yPercentage.set(relativeY);
  };

  return (
    <div className="perspective-[1000px] w-full h-full transform-gpu">
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => {
          setIsHovered(false);
          xPercentage.set(0);
          yPercentage.set(0);
        }}
        draggable={false}
        dir="rtl"
        className="group relative flex flex-col overflow-hidden rounded-[1.2rem] border border-white/50 backdrop-blur-3xl shadow-[0_20px_60px_rgba(0,0,0,0.08)] preserve-3d transition-shadow duration-300 [will-change:transform] hover:shadow-[0_30px_80px_rgba(0,0,0,0.12)]"
        style={{
          backgroundColor: `color-mix(in srgb, ${cardBg} 35%, transparent)`,
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
      >
        <svg className="border-trace-svg">
          <rect x="0" y="0" width="100%" height="100%" rx={20} ry={20} />
        </svg>
        <div
          style={{
            transform: isHovered ? "translateZ(10px)" : "translateZ(0px)",
            transformStyle: "preserve-3d",
          }}
          className="w-full h-full flex flex-col transition-transform duration-300 ease-out [will-change:transform]"
        >
          {children}
        </div>
      </motion.div>
    </div>
  );
}

function CaseCard({
  item,
  textColor,
  mutedColor,
  cardBg,
  onSelect,
  wasDraggingRef,
}: GalleryCardProps) {
  const mainImageUrl = getMediaUrl(item.mainImage);
  const beforeImageUrl = getMediaUrl(item.beforeImage);
  const afterImageUrl = getMediaUrl(item.afterImage);
  const canShowComparison = Boolean(
    item.patientConsent && beforeImageUrl && afterImageUrl,
  );

  const handleOpen = (e: React.MouseEvent) => {
    const target = e.target as HTMLElement;
    if (target.closest('[data-before-after-slider="true"]')) return;
    if (wasDraggingRef.current) return;
    onSelect(item);
  };

  return (
    <TiltCard cardBg={cardBg}>
      <div onClick={handleOpen} className="flex h-full cursor-pointer flex-col">
        {/* Significantly compressed image pane bounding box */}
        <div className="relative h-[150px] sm:h-[160px] md:h-[180px] w-full overflow-hidden bg-black/5 transform-gpu">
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
              alt={item.mainImage?.alt || item.title || "نمونه‌کار دندانپزشکی"}
              draggable={false}
              className="h-full w-full select-none object-cover transition duration-500 group-hover:scale-102"
            />
          ) : (
            <div className="h-full bg-black/5" />
          )}

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onSelect(item);
            }}
            aria-label="بزرگ‌نمایی نمونه‌کار"
            className="absolute bottom-2.5 left-2.5 z-30 grid h-8 w-8 place-items-center rounded-full border border-white/40 bg-black/50 text-white backdrop-blur-md transition hover:scale-105 hover:bg-black/75"
          >
            <Maximize2 size={13} />
          </button>
        </div>

        <div className="p-3 md:p-4 flex-1 flex flex-col justify-center">
          <h3
            className="font-display text-base font-black leading-tight tracking-tight"
            style={{ color: textColor }}
          >
            {item.title}
          </h3>
          {item.description ? (
            <p
              className="mt-1 line-clamp-2 text-[11px] md:text-xs leading-5"
              style={{ color: mutedColor }}
            >
              {item.description}
            </p>
          ) : null}
        </div>
      </div>
    </TiltCard>
  );
}

export function GalleryPreview({ cases = [], section }: GalleryPreviewProps) {
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const tickerRef = useRef<number | null>(null);
  const tickerDirection = useRef(1);

  const [activeCase, setActiveCase] = useState<GalleryCase | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isInteracting, setIsInteracting] = useState(false);
  const [canScrollBackward, setCanScrollBackward] = useState(false);
  const [canScrollForward, setCanScrollForward] = useState(false);

  const dragState = useRef({ startX: 0, scrollLeft: 0, moved: false });
  const wasDraggingRef = useRef(false);

  const textColor = section?.textColor || "var(--color-text)";
  const mutedColor = section?.mutedTextColor || "var(--color-muted)";
  const accentColor = section?.accentColor || "var(--color-primary)";
  const cardBg = section?.cardBackgroundColor || "var(--color-surface)";
  const buttonBg = section?.buttonBackgroundColor || "#ffffff";
  const buttonText = section?.buttonTextColor || "var(--color-text)";
  const sectionBg = section?.backgroundColor || "var(--color-background)";

  const updateScrollState = () => {
    const element = scrollerRef.current;
    if (!element) return;
    const maxScroll = element.scrollWidth - element.clientWidth;
    setCanScrollBackward(element.scrollLeft > 8);
    setCanScrollForward(element.scrollLeft < maxScroll - 8);
  };

  useEffect(() => {
    updateScrollState();
    const element = scrollerRef.current;
    if (!element) return;

    element.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState);

    return () => {
      element.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
      if (tickerRef.current) window.cancelAnimationFrame(tickerRef.current);
    };
  }, [cases.length]);

  useEffect(() => {
    const element = scrollerRef.current;
    if (!element) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let lastTime = performance.now();
    const animateTicker = (time: number) => {
      const delta = time - lastTime;
      lastTime = time;
      const maxScroll = element.scrollWidth - element.clientWidth;

      if (!isDragging && !isInteracting && !activeCase && maxScroll > 20) {
        const speed = window.innerWidth < 768 ? 0.018 : 0.014;
        element.scrollLeft += tickerDirection.current * speed * delta;

        if (element.scrollLeft >= maxScroll - 2) tickerDirection.current = -1;
        if (element.scrollLeft <= 2) tickerDirection.current = 1;
      }
      tickerRef.current = window.requestAnimationFrame(animateTicker);
    };

    tickerRef.current = window.requestAnimationFrame(animateTicker);
    return () => {
      if (tickerRef.current) window.cancelAnimationFrame(tickerRef.current);
    };
  }, [isDragging, isInteracting, activeCase, cases.length]);

  const scrollGallery = (direction: "backward" | "forward") => {
    const element = scrollerRef.current;
    if (!element) return;
    setIsInteracting(true);
    const amount = Math.min(element.clientWidth * 0.82, 540);

    element.scrollBy({
      left: direction === "forward" ? amount : -amount,
      behavior: "smooth",
    });
    window.setTimeout(() => setIsInteracting(false), 800);
  };

  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!scrollerRef.current || event.button !== 0) return;
    const target = event.target as HTMLElement;

    if (
      target.closest('[data-before-after-slider="true"]') ||
      target.closest("button, slot-handle")
    ) {
      return;
    }

    setIsDragging(true);
    setIsInteracting(true);
    dragState.current = {
      startX: event.clientX,
      scrollLeft: scrollerRef.current.scrollLeft,
      moved: false,
    };
  };

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || !scrollerRef.current) return;
    const distance = event.clientX - dragState.current.startX;
    if (Math.abs(distance) > 8) {
      if (!dragState.current.moved) {
        dragState.current.moved = true;
        wasDraggingRef.current = true;
        try {
          scrollerRef.current.setPointerCapture(event.pointerId);
        } catch {
          /* no-op */
        }
      }
      scrollerRef.current.scrollLeft = dragState.current.scrollLeft - distance;
    }
  };

  const stopDragging = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!scrollerRef.current) return;
    setIsDragging(false);
    try {
      scrollerRef.current.releasePointerCapture(event.pointerId);
    } catch {
      /* no-op */
    }

    window.setTimeout(() => {
      dragState.current.moved = false;
      wasDraggingRef.current = false;
      updateScrollState();
      setIsInteracting(false);
    }, 200);
  };

  if (section?.enabled === false) return null;

  return (
    <section
      className="relative py-14 md:py-16 container-soft"
      style={getHomeSectionStyle(section)}
    >
      <div
        className="pointer-events-none absolute inset-x-10 top-0 h-px opacity-30"
        style={{
          background: `linear-gradient(90deg, transparent, ${accentColor}, transparent)`,
        }}
      />
      <div className="w-full">
        <Reveal>
          <div className="mb-6 flex flex-col justify-between gap-4 md:mb-8 md:flex-row md:items-end">
            <div>
              <p
                className="mb-1 text-xs font-black tracking-wider uppercase"
                style={{ color: accentColor }}
              >
                {section?.eyebrow || "نمونه‌کارها"}
              </p>
              <h2
                className="font-display text-2xl font-black leading-tight tracking-tight md:text-4xl"
                style={{ color: textColor }}
              >
                {section?.title || "لبخندهایی که با دقت طراحی شده‌اند"}
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <div className="hidden items-center gap-1.5 md:flex">
                <button
                  type="button"
                  onClick={() => scrollGallery("forward")}
                  disabled={!canScrollForward}
                  className="grid h-9 w-9 place-items-center rounded-full border shadow-sm transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-35"
                  style={{
                    backgroundColor: buttonBg,
                    color: buttonText,
                    borderColor: `${accentColor}25`,
                  }}
                >
                  <ChevronRight size={16} />
                </button>
                <button
                  type="button"
                  onClick={() => scrollGallery("backward")}
                  disabled={!canScrollBackward}
                  className="grid h-9 w-9 place-items-center rounded-full border shadow-sm transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-35"
                  style={{
                    backgroundColor: buttonBg,
                    color: buttonText,
                    borderColor: `${accentColor}25`,
                  }}
                >
                  <ChevronLeft size={16} />
                </button>
              </div>

              <Link
                href={section?.buttonUrl || "/gallery"}
                className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-[11px] font-bold shadow-sm transition hover:-translate-y-0.5"
                style={{ backgroundColor: buttonBg, color: buttonText }}
              >
                {section?.buttonLabel || "مشاهده همه نمونه‌کارها"}
                <ArrowLeft size={14} />
              </Link>
            </div>
          </div>
        </Reveal>

        <div className="relative w-full">
          <div
            className="horizontal-edge-fade-left"
            style={{
              opacity: canScrollBackward ? 1 : 0,
              background: `linear-gradient(90deg, ${sectionBg}, transparent)`,
            }}
          />
          <div
            className="horizontal-edge-fade-right"
            style={{
              opacity: canScrollForward ? 1 : 0,
              background: `linear-gradient(270deg, ${sectionBg}, transparent)`,
            }}
          />
          <div
            ref={scrollerRef}
            dir="ltr"
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={stopDragging}
            onPointerCancel={stopDragging}
            onPointerLeave={(event) => isDragging && stopDragging(event)}
            className="flex gap-4 overflow-x-auto pb-4 select-none transform-gpu [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {cases.length > 0
              ? cases.map((item, index) => (
                  <Reveal
                    key={item.id}
                    delay={index * 60}
                    // Highly compressed baseline scale configuration targets to render more blocks simultaneously
                    className="shrink-0 basis-[68%] sm:basis-[42%] md:basis-[340px] xl:basis-[360px]"
                  >
                    <CaseCard
                      item={item}
                      textColor={textColor}
                      mutedColor={mutedColor}
                      cardBg={cardBg}
                      onSelect={setActiveCase}
                      wasDraggingRef={wasDraggingRef}
                    />
                  </Reveal>
                ))
              : [1, 2, 3].map((item) => (
                  <Reveal
                    key={item}
                    className="shrink-0 basis-[68%] sm:basis-[42%] md:basis-[340px]"
                  >
                    <div className="h-[230px] rounded-[1.2rem] bg-black/5 animate-pulse" />
                  </Reveal>
                ))}
          </div>
        </div>
      </div>

      <GalleryCaseModal
        item={activeCase}
        onClose={() => setActiveCase(null)}
      />
    </section>
  );
}
