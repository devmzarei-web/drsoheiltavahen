"use client";

/* eslint-disable @next/next/no-img-element */

import Link from "next/link";
import { useRouter } from "next/navigation";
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
  wasDraggingRef?: React.MutableRefObject<boolean>;
};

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
  wasDraggingRef,
}: ServiceCardProps) {
  const router = useRouter();
  const iconUrl = getMediaUrl(service.icon);

  const hasDedicatedPage =
    Boolean(service.slug) && !service.slug?.startsWith("inline-");
  const serviceUrl = hasDedicatedPage
    ? `/services/${service.slug}`
    : `/services#treatment-${service.id}`;

  const handleCardClick = (e: React.MouseEvent<HTMLElement>) => {
    const target = e.target as HTMLElement;
    if (target.closest("a")) return;
    if (wasDraggingRef?.current) return;
    router.push(serviceUrl);
  };

  return (
    <article
      dir="rtl"
      onClick={handleCardClick}
      role="link"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          router.push(serviceUrl);
        }
      }}
      className={`service-preview-card group relative flex h-full w-full cursor-pointer flex-col items-center justify-center overflow-hidden text-center backdrop-blur-xl border transition-all duration-400 hover:-translate-y-1.5 hover:shadow-[0_24px_60px_rgba(0,0,0,0.11)] ${
        compact
          ? "min-h-[210px] rounded-[1.25rem] px-4 py-5 md:min-h-[230px] md:px-5 md:py-6"
          : "min-h-[240px] rounded-[1.4rem] px-5 py-6 md:min-h-[290px] md:rounded-[1.6rem] md:px-6 md:py-8"
      }`}
      style={{
        backgroundColor: `color-mix(in srgb, ${cardBackground} 72%, transparent)`,
        borderColor: `color-mix(in srgb, ${cardAccent} 26%, transparent)`,
        color: cardText,
        boxShadow: "0 14px 40px rgba(0,0,0,0.06)",
      }}
    >
      {/* Subtle champagne top hairline glow on hover */}
      <div
        className="pointer-events-none absolute inset-x-8 top-0 h-px opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background: `linear-gradient(90deg, transparent, ${cardAccent}, transparent)`,
        }}
      />

      <div className="relative z-10 flex flex-col items-center">
        <div
          className={`grid place-items-center transition-transform duration-500 ease-out group-hover:scale-105 group-hover:-translate-y-1 ${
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
            <Sparkles size={compact ? 42 : 56} style={{ color: cardText }} />
          )}
        </div>

        <h3
          className={`service-preview-card-title font-display font-black leading-[1.25] tracking-tight ${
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
          className={`luxury-button inline-flex items-center gap-2 rounded-full font-bold shadow-md transition duration-300 ${
            compact ? "mt-4 px-4 py-2 text-[11px]" : "mt-5 px-5 py-2.5 text-xs"
          }`}
          style={{
            backgroundColor: buttonBackground,
            color: buttonText,
          }}
        >
          <span>{section?.buttonLabel || "مشاهده درمان"}</span>
          <ArrowLeft
            size={compact ? 13 : 15}
            className="transition-transform duration-300 group-hover:-translate-x-0.5"
          />
        </Link>
      </div>
    </article>
  );
}

export function ServicesPreview({
  services = [],
  section,
}: ServicesPreviewProps) {
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const isDragging = useRef(false);
  const wasDraggingRef = useRef(false);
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

  const sortedServices = [...services].sort((a, b) => {
    const orderA = typeof a.order === "number" ? a.order : 10;
    const orderB = typeof b.order === "number" ? b.order : 10;
    return orderA - orderB;
  });

  useEffect(() => {
    if (!isHorizontal) return;

    const element = scrollerRef.current;
    if (!element) return;

    const syncScrollState = () => {
      const maxScroll = element.scrollWidth - element.clientWidth;
      setCanScrollBackward(element.scrollLeft > 8);
      setCanScrollForward(element.scrollLeft < maxScroll - 8);
    };

    syncScrollState();

    const onScroll = () => {
      window.requestAnimationFrame(syncScrollState);
    };

    element.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", syncScrollState);

    return () => {
      element.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", syncScrollState);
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

    isDragging.current = true;
    setDraggingState(true);

    dragState.current = {
      startX: event.clientX,
      scrollLeft: scrollerRef.current.scrollLeft,
      moved: false,
    };
  };

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging.current || !scrollerRef.current) return;

    const distance = event.clientX - dragState.current.startX;

    if (Math.abs(distance) > 8) {
      if (!dragState.current.moved) {
        dragState.current.moved = true;
        wasDraggingRef.current = true;
        try {
          scrollerRef.current.setPointerCapture(event.pointerId);
        } catch {
          // no-op
        }
      }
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
      wasDraggingRef.current = false;
    }, 180);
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
      className="py-14 md:py-16 container-soft relative overflow-hidden"
      style={{ backgroundColor: sectionBackground }}
    >
      {/* Subtle Architectural Hairline Top Divider */}
      <div
        className="pointer-events-none absolute inset-x-10 top-0 h-px opacity-30"
        style={{
          background: `linear-gradient(90deg, transparent, ${cardAccent}, transparent)`,
        }}
      />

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
            {/* Soft Horizontal Edge Fade Masks */}
            <div
              className="horizontal-edge-fade-left"
              style={{
                opacity: canScrollBackward ? 1 : 0,
                background: `linear-gradient(90deg, ${sectionBackground}, transparent)`,
              }}
            />
            <div
              className="horizontal-edge-fade-right"
              style={{
                opacity: canScrollForward ? 1 : 0,
                background: `linear-gradient(270deg, ${sectionBackground}, transparent)`,
              }}
            />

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
              className={`smooth-horizontal-scroll flex gap-4 overflow-x-auto pb-4 select-none md:gap-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${
                draggingState ? "is-paused cursor-grabbing" : "cursor-grab"
              }`}
            >
              {sortedServices.map((service, index) => (
                <Reveal
                  key={service.id}
                  delay={index * 50}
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
                    wasDraggingRef={wasDraggingRef}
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
              <Reveal key={service.id} delay={index * 50}>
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
