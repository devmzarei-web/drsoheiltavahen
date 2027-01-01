"use client";

/* eslint-disable @next/next/no-img-element */

import Link from "next/link";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowLeft, ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { getMediaUrl } from "@/lib/cms";
import type { HomeServicesSection, Service } from "@/types/cms";
import { Reveal } from "./Reveal";

type ServicesPreviewProps = {
  services?: Service[];
  section?: HomeServicesSection;
};

type ServiceCardProps = {
  service: Service;
  section?: HomeServicesSection;
  cardBackground: string;
  cardText: string;
  cardAccent: string;
  buttonBackground: string;
  buttonText: string;
  mutedText: string;
  compact?: boolean;
};

function TiltCard({
  children,
  cardBackground,
  cardText,
  compact,
}: {
  children: React.ReactNode;
  cardBackground: string;
  cardText: string;
  compact: boolean;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const xPercentage = useMotionValue(0);
  const yPercentage = useMotionValue(0);

  const rotateXTransform = useTransform(yPercentage, [-0.5, 0.5], [5, -5]);
  const rotateYTransform = useTransform(xPercentage, [-0.5, 0.5], [-5, 5]);

  const springConfig = { stiffness: 200, damping: 24, mass: 0.25 };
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

  const handleMouseLeave = () => {
    setIsHovered(false);
    xPercentage.set(0);
    yPercentage.set(0);
  };

  return (
    <div className="perspective-[1000px] w-full h-full transform-gpu">
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={handleMouseLeave}
        draggable={false}
        dir="rtl"
        className={`service-preview-card group relative flex flex-col items-center justify-center overflow-hidden text-center backdrop-blur-3xl border border-white/60 shadow-[0_20px_60px_rgba(0,0,0,0.08)] preserve-3d transition-shadow duration-300 [will-change:transform] hover:shadow-[0_30px_80px_rgba(0,0,0,0.12)] ${
          compact
            ? "min-h-[210px] rounded-[1.2rem] px-4 py-5 md:min-h-[230px] md:px-5 md:py-6"
            : "min-h-[240px] rounded-[1.35rem] px-5 py-6 md:min-h-[290px] md:rounded-[1.5rem] md:px-6 md:py-8"
        }`}
        style={{
          backgroundColor: `color-mix(in srgb, ${cardBackground} 35%, transparent)`,
          color: cardText,
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
      >
        <svg className="border-trace-svg">
          <rect x="0" y="0" width="100%" height="100%" rx={compact ? 19 : 24} ry={compact ? 19 : 24} />
        </svg>
        <div
          style={{
            transform: isHovered ? "translateZ(12px)" : "translateZ(0px)",
            transformStyle: "preserve-3d",
          }}
          className="w-full h-full flex flex-col items-center justify-center transition-transform duration-300 ease-out [will-change:transform]"
        >
          {children}
        </div>
      </motion.div>
    </div>
  );
}

function ServiceCard({
  service,
  section,
  cardBackground,
  cardText,
  cardAccent,
  buttonBackground,
  buttonText,
  mutedText,
  compact = false,
}: ServiceCardProps) {
  const iconUrl = getMediaUrl(service.icon);

  const hasDedicatedPage = service.slug && !service.slug.startsWith("inline-");
  const serviceUrl = hasDedicatedPage
    ? `/services/${service.slug}`
    : `/services?id=treatment-${service.id}`;

  return (
    <TiltCard
      cardBackground={cardBackground}
      cardText={cardText}
      compact={compact}
    >
      <div
        className={`pointer-events-none absolute left-1/2 top-[24%] -translate-x-1/2 rounded-full opacity-35 blur-3xl transition-opacity duration-500 group-hover:opacity-60 ${
          compact ? "h-20 w-20" : "h-32 w-32"
        }`}
        style={{ backgroundColor: cardAccent, transform: "translateZ(-10px)" }}
      />

      <div className="relative z-10 flex flex-col items-center">
        <div
          className={`grid place-items-center transition-all duration-500 ease-out group-hover:scale-106 group-hover:-translate-y-1.5 ${
            compact
              ? "mb-3 h-14 w-14"
              : "mb-4 h-16 w-16 md:mb-6 md:h-20 md:w-20"
          }`}
        >
          {iconUrl ? (
            <img
              src={iconUrl}
              draggable={false}
              alt={service.icon?.alt || service.title || "آیکون خدمت"}
              className={
                compact
                  ? "h-12 w-12 object-contain"
                  : "h-14 w-14 object-contain md:h-20 md:w-20"
              }
            />
          ) : (
            <Sparkles size={compact ? 45 : 64} style={{ color: cardText }} />
          )}
        </div>

        <h3
          className={`service-preview-card-title font-display font-black leading-[1.2] tracking-tight ${
            compact
              ? "max-w-[200px] text-lg"
              : "max-w-[280px] text-xl md:text-2xl"
          }`}
        >
          {service.title}
        </h3>

        <p
          className={`service-preview-card-text line-clamp-2 font-medium ${
            compact
              ? "mt-2 max-w-[210px] text-xs leading-6"
              : "mt-3 max-w-[300px] text-xs md:text-sm leading-6 md:leading-7"
          }`}
          style={{ color: mutedText }}
        >
          {service.shortDescription || "مشاهده جزئیات درمان"}
        </p>

        <Link
          href={serviceUrl}
          draggable={false}
          onPointerDown={(event) => event.stopPropagation()}
          onPointerUp={(event) => event.stopPropagation()}
          className={`luxury-button shimmer-sweep-btn inline-flex items-center gap-2 rounded-full font-bold shadow-md transition duration-300 ${
            compact ? "mt-4 px-4 py-2 text-[11px]" : "mt-5 px-5 py-2.5 text-xs"
          }`}
          style={{
            backgroundColor: buttonBackground,
            color: buttonText,
          }}
        >
          {section?.buttonLabel || "مشاهده درمان"}
          <ArrowLeft size={compact ? 13 : 15} />
        </Link>
      </div>
    </TiltCard>
  );
}

export function ServicesPreview({
  services = [],
  section,
}: ServicesPreviewProps) {
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const mobileAutoTimerRef = useRef<number | null>(null);
  const pauseTimerRef = useRef<number | null>(null);
  const isDragging = useRef(false);
  const [draggingState, setDraggingState] = useState(false);
  const [canScrollBackward, setCanScrollBackward] = useState(false);
  const [canScrollForward, setCanScrollForward] = useState(false);

  const dragState = useRef({
    startX: 0,
    scrollLeft: 0,
    moved: false,
  });

  const isHorizontal = section?.layout !== "grid";

  const cardBackground = section?.cardBackgroundColor || "#F8F5EE";
  const cardText = section?.textColor || "#000000";
  const cardAccent = section?.accentColor || "#B5A58B";
  const buttonBackground = section?.buttonBackgroundColor || "#000000";
  const buttonText = section?.buttonTextColor || "#F8F5EE";
  const mutedText = section?.mutedTextColor || "#5E554A";
  const sectionBackground = section?.backgroundColor || "#DBCFB6";

  const sectionTitle =
    section?.title?.trim() ||
    (section?.eyebrow?.includes("عمومی")
      ? "درمان‌های عمومی"
      : "درمان‌های تخصصی");

  // سورت اتوماتیک بر اساس فیلد order جدید در فرانت صفحه اصلی
  const sortedServices = [...services].sort((a, b) => {
    const orderA = typeof a.order === "number" ? a.order : 10;
    const orderB = typeof b.order === "number" ? b.order : 10;
    return orderA - orderB;
  });

  const updateScrollState = () => {
    const element = scrollerRef.current;
    if (!element || !isHorizontal) return;

    const maxScroll = element.scrollWidth - element.clientWidth;
    setCanScrollBackward(element.scrollLeft > 8);
    setCanScrollForward(element.scrollLeft < maxScroll - 8);
  };

  const pauseMobileAuto = (duration = 1400) => {
    if (pauseTimerRef.current) {
      window.clearTimeout(pauseTimerRef.current);
    }
    pauseTimerRef.current = window.setTimeout(() => {}, duration);
  };

  useEffect(() => {
    if (!isHorizontal) return;

    const element = scrollerRef.current;
    if (!element) return;

    updateScrollState();

    const onScroll = () => {
      window.requestAnimationFrame(updateScrollState);
    };

    element.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", updateScrollState);

    return () => {
      element.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", updateScrollState);
      if (mobileAutoTimerRef.current)
        window.clearInterval(mobileAutoTimerRef.current);
      if (pauseTimerRef.current) window.clearTimeout(pauseTimerRef.current);
    };
  }, [isHorizontal, sortedServices.length]);

  const scrollServices = (direction: "backward" | "forward") => {
    const element = scrollerRef.current;
    if (!element) return;

    const amount = Math.min(element.clientWidth * 0.82, 720);

    element.scrollBy({
      left: direction === "forward" ? amount : -amount,
      behavior: "smooth",
    });
  };

  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!isHorizontal || !scrollerRef.current) return;
    if (event.button !== 0) return;

    const target = event.target as HTMLElement;
    if (target.closest("a, button")) return;

    pauseMobileAuto(1600);
    isDragging.current = true;
    setDraggingState(true);

    dragState.current = {
      startX: event.clientX,
      scrollLeft: scrollerRef.current.scrollLeft,
      moved: false,
    };

    scrollerRef.current.setPointerCapture(event.pointerId);
  };

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging.current || !scrollerRef.current) return;

    const distance = event.clientX - dragState.current.startX;

    if (Math.abs(distance) > 8) {
      dragState.current.moved = true;
      scrollerRef.current.scrollLeft = dragState.current.scrollLeft - distance;
    }
  };

  const stopDragging = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!scrollerRef.current) return;

    isDragging.current = false;
    setDraggingState(false);

    try {
      scrollerRef.current.releasePointerCapture(event.pointerId);
    } catch {
      // no-op
    }

    window.setTimeout(() => {
      dragState.current.moved = false;
      updateScrollState();
    }, 180);

    pauseMobileAuto(1200);
  };

  const preventClickAfterDrag = (event: React.MouseEvent<HTMLDivElement>) => {
    const target = event.target as HTMLElement;
    if (target.closest("a")) return;

    if (!dragState.current.moved) return;
    event.preventDefault();
    event.stopPropagation();
  };

  if (section?.enabled === false) return null;

  return (
    <section
      id={
        sectionTitle.includes("عمومی")
          ? "general-treatments"
          : sectionTitle.includes("زیبایی")
            ? "aesthetic-treatments"
            : "specialty-treatments"
      }
      className="py-12 container-soft relative overflow-hidden"
      style={{ backgroundColor: sectionBackground }}
    >
      {/* Ambient background light orbs */}
      <div className="floating-orb w-72 h-72 bg-[var(--color-glow)] top-20 right-10" />
      <div className="floating-orb w-64 h-64 bg-[var(--color-primary-dark)]/10 bottom-10 left-10" style={{ animationDelay: "-8s", animationDuration: "20s" }} />

      <div className="relative z-10 w-full">
        <Reveal>
          <div className="mb-6 flex items-end justify-between gap-6 md:mb-8">
            <h2
              className="font-display text-3xl font-black leading-tight tracking-tight md:text-5xl"
              style={{ color: cardText }}
            >
              {sectionTitle}
            </h2>

            {isHorizontal ? (
              <div className="hidden items-center gap-2 md:flex">
                <button
                  type="button"
                  onClick={() => scrollServices("forward")}
                  disabled={!canScrollForward}
                  aria-label="خدمت بعدی"
                  className="grid h-10 w-10 place-items-center rounded-full border shadow-md transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-35"
                  style={{
                    backgroundColor: cardBackground,
                    color: cardText,
                    borderColor: `${cardAccent}35`,
                  }}
                >
                  <ChevronRight size={16} />
                </button>

                <button
                  type="button"
                  onClick={() => scrollServices("backward")}
                  disabled={!canScrollBackward}
                  aria-label="خدمت قبلی"
                  className="grid h-10 w-10 place-items-center rounded-full border shadow-md transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-35"
                  style={{
                    backgroundColor: cardBackground,
                    color: cardText,
                    borderColor: `${cardAccent}35`,
                  }}
                >
                  <ChevronLeft size={16} />
                </button>
              </div>
            ) : null}
          </div>
        </Reveal>

        {isHorizontal ? (
          <div className="relative w-full">
            <div
              ref={scrollerRef}
              dir="ltr"
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={stopDragging}
              onPointerCancel={stopDragging}
              onPointerLeave={(event) => {
                if (isDragging.current) stopDragging(event);
              }}
              onClickCapture={preventClickAfterDrag}
              className={`smooth-horizontal-scroll flex gap-4 overflow-x-auto pb-4 select-none md:gap-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${
                draggingState ? "is-paused cursor-grabbing" : "cursor-grab"
              }`}
            >
              {sortedServices.map((service, index) => (
                <Reveal
                  key={service.id}
                  delay={index * 60}
                  className="shrink-0 basis-[72%] sm:basis-[48%] md:basis-[360px] xl:basis-[390px]"
                >
                  <ServiceCard
                    service={service}
                    section={section}
                    cardBackground={cardBackground}
                    cardText={cardText}
                    cardAccent={cardAccent}
                    buttonBackground={buttonBackground}
                    buttonText={buttonText}
                    mutedText={mutedText}
                    compact={false}
                  />
                </Reveal>
              ))}
            </div>

            <div className="pointer-events-none mt-2 flex justify-center md:hidden">
              <div
                className="relative h-1 w-12 overflow-hidden rounded-full"
                style={{ backgroundColor: `${cardAccent}25` }}
              >
                <span
                  className="absolute top-0 h-full w-4 rounded-full"
                  style={{
                    backgroundColor: cardAccent,
                    animation:
                      "horizontal-scroll-hint 1.65s ease-in-out infinite alternate",
                  }}
                />
              </div>
            </div>
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {sortedServices.map((service, index) => (
              <Reveal key={service.id} delay={index * 60}>
                <ServiceCard
                  service={service}
                  section={section}
                  cardBackground={cardBackground}
                  cardText={cardText}
                  cardAccent={cardAccent}
                  buttonBackground={buttonBackground}
                  buttonText={buttonText}
                  mutedText={mutedText}
                />
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
