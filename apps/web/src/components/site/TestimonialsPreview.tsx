"use client";

import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowLeft, ChevronLeft, ChevronRight, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { getMediaUrl } from "@/lib/cms";
import { getHomeSectionStyle } from "@/lib/home-section-style";
import type { HomeTestimonialsSection, PatientTestimonial } from "@/types/cms";
import { Reveal } from "./Reveal";
import { TestimonialStoryModal } from "./TestimonialStoryModal";

type TestimonialsPreviewProps = {
  testimonials?: PatientTestimonial[];
  section?: HomeTestimonialsSection;
};

type ReelCardProps = {
  item: PatientTestimonial;
  onOpenStory: (item: PatientTestimonial) => void;
  wasDraggingRef: React.MutableRefObject<boolean>;
};

function ReelVideoCard({ item, onOpenStory, wasDraggingRef }: ReelCardProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isVideoReady, setIsVideoReady] = useState(false);

  const xPercentage = useMotionValue(0);
  const yPercentage = useMotionValue(0);

  const rotateXTransform = useTransform(yPercentage, [-0.5, 0.5], [5, -5]);
  const rotateYTransform = useTransform(xPercentage, [-0.5, 0.5], [-5, 5]);

  const springConfig = { stiffness: 200, damping: 24, mass: 0.25 };
  const rotateX = useSpring(rotateXTransform, springConfig);
  const rotateY = useSpring(rotateYTransform, springConfig);

  const rawVideoUrl = getMediaUrl(item.video);

  const maskedVideoUrl = (() => {
    if (!rawVideoUrl) return null;
    const filename = rawVideoUrl.substring(rawVideoUrl.lastIndexOf("/") + 1);
    const cleanFilename = filename.split("?")[0];
    if (!cleanFilename.endsWith(".mp4")) return null;
    const filenameWithoutExt = cleanFilename.slice(0, -4);
    return `/assets/previews/${filenameWithoutExt}.txt`;
  })();

  const playVideo = () => {
    setIsPlaying(true);
    const video = videoRef.current;
    if (video) {
      video.play().catch(() => {
        // Autoplay blocked or unavailable
      });
    }
  };

  const pauseVideo = () => {
    setIsPlaying(false);
    setIsVideoReady(false);
    const video = videoRef.current;
    if (video) {
      video.pause();
      video.currentTime = 0;
    }
  };

  const handleMouseEnter = () => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    playVideo();
  };

  const handleMouseLeave = () => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    xPercentage.set(0);
    yPercentage.set(0);
    pauseVideo();
  };

  const handleOpenModal = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (wasDraggingRef.current) return;
    pauseVideo();
    onOpenStory(item);
  };

  const posterSrc = getMediaUrl(item.coverImage);
  const hasLinkedStory = Boolean(
    item.linkedArticle && typeof item.linkedArticle === "object",
  );
  const buttonText = hasLinkedStory
    ? "مشاهده داستان درمان"
    : "مشاهده تجربه بیمار";

  return (
    <div className="perspective-[1000px] w-full h-full transform-gpu">
      <motion.div
        ref={cardRef}
        onMouseMove={(e) => {
          if (
            window.matchMedia("(pointer: coarse)").matches ||
            !cardRef.current
          )
            return;
          const { clientX, clientY } = e;
          const { left, top, width, height } =
            cardRef.current.getBoundingClientRect();
          xPercentage.set((clientX - left) / width - 0.5);
          yPercentage.set((clientY - top) / height - 0.5);
        }}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onClick={handleOpenModal}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            handleOpenModal();
          }
        }}
        className="group relative w-full aspect-[9/16] overflow-hidden rounded-[1.5rem] border border-white/10 shadow-lg preserve-3d transition-shadow duration-300 [will-change:transform] hover:shadow-2xl cursor-pointer bg-neutral-950/50 backdrop-blur-md"
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      >
        {/* Background Visual Layer */}
        <div className="absolute inset-0 z-0 h-full w-full bg-neutral-950 transform-gpu pointer-events-none">
          {maskedVideoUrl && (
            <video
              ref={videoRef}
              src={maskedVideoUrl}
              loop
              muted
              playsInline
              autoPlay={false}
              poster={posterSrc || undefined}
              preload="metadata"
              controlsList="nodownload nofullscreen noremoteplayback"
              onContextMenu={(e) => e.preventDefault()}
              onPlaying={() => setIsVideoReady(true)}
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-103"
            />
          )}

          {posterSrc && (
            <Image
              src={posterSrc}
              alt={item.fullName || "Cover preview"}
              fill
              unoptimized
              sizes="(max-width: 640px) 68vw, (max-width: 768px) 42vw, 260px"
              className={`object-cover pointer-events-none transition-opacity duration-300 z-10 ${
                isVideoReady ? "opacity-0" : "opacity-100"
              }`}
            />
          )}

          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent z-20 pointer-events-none" />
        </div>

        {/* Play Icon Layer */}
        <div
          className={`absolute inset-0 grid place-items-center z-10 transition-all duration-300 pointer-events-none ${isPlaying ? "opacity-0 scale-75" : "opacity-100 scale-100"}`}
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/20 backdrop-blur-md border border-white/30 shadow-md text-white">
            <Play
              size={18}
              fill="currentColor"
              className="translate-x-[-1px]"
            />
          </div>
        </div>

        {/* Foreground Interactive Content Layer */}
        <div
          style={{
            transform: "translateZ(15px)",
            transformStyle: "preserve-3d",
          }}
          className="absolute inset-x-0 bottom-0 z-30 flex flex-col p-5 pb-6 text-right select-none pointer-events-none"
        >
          {item.treatmentTitle && (
            <span className="text-[10px] font-black uppercase tracking-wider text-neutral-300 drop-shadow-[0_1px_2px_rgba(0,0,0,0.6)] mb-1">
              {item.treatmentTitle}
            </span>
          )}

          <h3 className="font-display text-lg font-black text-white leading-tight tracking-tight drop-shadow-[0_1px_3px_rgba(0,0,0,0.8)]">
            {item.fullName}
          </h3>

          {item.shortSummary && (
            <p className="mt-1.5 text-xs font-medium text-neutral-200 line-clamp-2 leading-relaxed antialiased drop-shadow-[0_1px_2px_rgba(0,0,0,0.6)]">
              {item.shortSummary}
            </p>
          )}

          <div className="mt-4 pointer-events-auto relative z-40">
            <button
              type="button"
              onPointerDown={(e) => e.stopPropagation()}
              onClick={handleOpenModal}
              className="inline-flex h-10 items-center justify-center gap-1.5 whitespace-nowrap w-full rounded-full bg-white px-4 text-xs font-bold text-neutral-900 shadow-md transition duration-300 hover:bg-neutral-100 hover:scale-[1.02] active:scale-[0.98]"
            >
              <span>{buttonText}</span>
              <ArrowLeft size={14} className="shrink-0" />
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export function TestimonialsPreview({
  testimonials = [],
  section,
}: TestimonialsPreviewProps) {
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const tickerRef = useRef<number | null>(null);
  const tickerDirection = useRef(1);

  const [activeTestimonial, setActiveTestimonial] =
    useState<PatientTestimonial | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isInteracting, setIsInteracting] = useState(false);
  const [canScrollBackward, setCanScrollBackward] = useState(false);
  const [canScrollForward, setCanScrollForward] = useState(false);

  const dragState = useRef({ startX: 0, scrollLeft: 0, moved: false });
  const wasDraggingRef = useRef(false);

  const textColor = section?.textColor || "#000000";
  const accentColor = section?.accentColor || "#B5A58B";
  const buttonBg = section?.cardBackgroundColor || "#ffffff";
  const buttonText = section?.textColor || "#000000";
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
  }, [testimonials?.length]);

  useEffect(() => {
    const element = scrollerRef.current;
    if (!element) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let lastTime = performance.now();
    const animateTicker = (time: number) => {
      const delta = time - lastTime;
      lastTime = time;
      const maxScroll = element.scrollWidth - element.clientWidth;

      if (!isDragging && !isInteracting && !activeTestimonial && maxScroll > 20) {
        const speed = window.innerWidth < 768 ? 0.015 : 0.011;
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
  }, [isDragging, isInteracting, activeTestimonial, testimonials?.length]);

  const scrollReels = (direction: "backward" | "forward") => {
    const element = scrollerRef.current;
    if (!element) return;
    setIsInteracting(true);
    const amount = Math.min(element.clientWidth * 0.82, 480);

    element.scrollBy({
      left: direction === "forward" ? amount : -amount,
      behavior: "smooth",
    });
    window.setTimeout(() => setIsInteracting(false), 800);
  };

  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!scrollerRef.current || event.button !== 0) return;
    const target = event.target as HTMLElement;

    if (target.closest("a, button")) return;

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
      id="patient-testimonials"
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
                {section?.eyebrow || "تجربه دیگران"}
              </p>
              <h2
                className="font-display text-2xl font-black leading-tight tracking-tight md:text-4xl"
                style={{ color: textColor }}
              >
                {section?.title || "برخی تجربه‌های بیماران دکتر سهیل تواهن"}
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <div className="hidden items-center gap-1.5 md:flex">
                <button
                  type="button"
                  onClick={() => scrollReels("forward")}
                  disabled={!canScrollForward}
                  aria-label="اسلاید بعدی"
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
                  onClick={() => scrollReels("backward")}
                  disabled={!canScrollBackward}
                  aria-label="اسلاید قبلی"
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
            {testimonials?.length > 0
              ? testimonials.map((item, index) => (
                  <Reveal
                    key={item.id}
                    delay={index * 60}
                    className="shrink-0 basis-[68%] sm:basis-[42%] md:basis-[240px] xl:basis-[260px]"
                  >
                    <ReelVideoCard
                      item={item}
                      onOpenStory={setActiveTestimonial}
                      wasDraggingRef={wasDraggingRef}
                    />
                  </Reveal>
                ))
              : [1, 2, 3, 4, 5].map((item) => (
                  <Reveal
                    key={item}
                    className="shrink-0 basis-[68%] sm:basis-[42%] md:basis-[240px]"
                  >
                    <div className="w-full aspect-[9/16] rounded-[1.5rem] bg-neutral-900 animate-pulse" />
                  </Reveal>
                ))}
          </div>
        </div>
      </div>

      <TestimonialStoryModal
        testimonial={activeTestimonial}
        onClose={() => setActiveTestimonial(null)}
      />
    </section>
  );
}
