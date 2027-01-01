"use client";

import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Menu, Sparkles } from "lucide-react";

type NavItem = {
  id: string;
  label: string;
};

type TreatmentNavProps = {
  items: NavItem[];
  accentColor?: string;
  surfaceColor?: string;
  textColor?: string;
};

export function TreatmentNav({
  items,
  accentColor = "#B5A58B",
  surfaceColor = "#FFF8EF",
  textColor = "#11100E",
}: TreatmentNavProps) {
  const [activeId, setActiveId] = useState(items[0]?.id || "");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // مانیتور اسکرول صفحه برای همگام‌سازی موقعیت بدون گپ با هدر اصلی
  useEffect(() => {
    const handleWindowScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleWindowScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleWindowScroll);
  }, []);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const deepLinkId = params.get("id");

    if (deepLinkId) {
      const timer = setTimeout(() => {
        const element = document.getElementById(deepLinkId);
        if (element) {
          const offset = isScrolled ? 140 : 160;
          const elementPosition =
            element.getBoundingClientRect().top + window.scrollY;

          window.scrollTo({
            top: elementPosition - offset,
            behavior: "smooth",
          });
          setActiveId(deepLinkId);
        }
      }, 400);

      return () => clearTimeout(timer);
    }
  }, [isScrolled]);

  useEffect(() => {
    const handleIntersect = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveId(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersect, {
      rootMargin: "-35% 0px -55% 0px",
    });

    items.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) {
        observer.observe(el);
      }
    });

    return () => observer.disconnect();
  }, [items]);

  const handleScrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (!element) return;

    const offset = isScrolled ? 140 : 160;
    const elementPosition =
      element.getBoundingClientRect().top + window.scrollY;

    window.scrollTo({
      top: elementPosition - offset,
      behavior: "smooth",
    });
    setActiveId(id);
    setIsDropdownOpen(false);
  };

  if (items.length === 0) return null;

  const activeItemLabel =
    items.find((item) => item.id === activeId)?.label || "انتخاب درمان";
  const selectText = decodeURIComponent(
    "%D8%A7%D9%86%D8%AA%D8%AE%D8%A7%D8%A8%20%D8%AF%D8%B1%D9%85%D8%A7%D9%86",
  );

  // اصلاح کلمه هاردکد شده درمان فعلی از طریق دیکد آدرس استاندارد
  const currentText = decodeURIComponent(
    "%D8%AF%D8%B1%D9%85%D8%A7%D9%86%20%D9%81%D8%B9%D9%84%DB%8C%3A",
  );
  const listText = decodeURIComponent(
    "%D9%84%DB%8C%D8%B3%D8%AA%20%D8%AF%D8%B1%D9%85%D8%A7%D9%86%E2%80%8C%D9%87%D8%A7",
  );

  return (
    <nav
      dir="rtl"
      className={`sticky z-30 w-full border-b backdrop-blur-xl transition-all duration-300 py-3 md:py-3.5 select-none transform-gpu border-white/10 shadow-[0_4px_20px_rgba(0,0,0,0.02)] ${
        isScrolled ? "top-[80px]" : "top-[96px]"
      }`}
      style={{
        backgroundColor: `color-mix(in srgb, ${surfaceColor} 90%, transparent)`,
        borderColor: `color-mix(in srgb, ${accentColor} 12%, transparent)`,
      }}
    >
      <div className="container-soft max-w-7xl px-4 mx-auto">
        {/* --- نمایش نسخه موبایل --- */}
        <div ref={dropdownRef} className="relative block md:hidden w-full">
          <button
            type="button"
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className="flex w-full items-center justify-between rounded-[1.25rem] border px-5 py-3.5 text-xs font-black transition-all active:scale-[0.98]"
            style={{
              backgroundColor: `color-mix(in srgb, ${surfaceColor} 95%, #000 3%)`,
              borderColor: `color-mix(in srgb, ${accentColor} 30%, transparent)`,
              color: textColor,
            }}
          >
            <div className="flex items-center gap-2.5">
              <span className="relative flex h-2 w-2">
                <span
                  className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75"
                  style={{ backgroundColor: accentColor }}
                ></span>
                <span
                  className="relative inline-flex rounded-full h-2 w-2"
                  style={{ backgroundColor: accentColor }}
                ></span>
              </span>
              <span className="opacity-60 font-medium">{currentText}</span>
              <span className="font-bold">{activeItemLabel}</span>
            </div>
            <div
              className="flex items-center gap-2 border-r pr-3"
              style={{
                borderColor: `color-mix(in srgb, ${accentColor} 20%, transparent)`,
              }}
            >
              <span className="text-[10px] font-black opacity-85">
                {listText}
              </span>
              <ChevronDown
                size={14}
                className={`transition-transform duration-300 ${isDropdownOpen ? "rotate-180" : ""}`}
                style={{ color: accentColor }}
              />
            </div>
          </button>

          <AnimatePresence>
            {isDropdownOpen && (
              <motion.div
                initial={{ opacity: 0, y: -10, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.98 }}
                transition={{ duration: 0.15, ease: "easeOut" }}
                className="absolute left-0 right-0 z-50 mt-2 max-h-[60vh] overflow-y-auto rounded-[1.5rem] border p-2.5 shadow-2xl backdrop-blur-2xl"
                style={{
                  backgroundColor: `color-mix(in srgb, ${surfaceColor} 98%, transparent)`,
                  borderColor: `color-mix(in srgb, ${accentColor} 25%, transparent)`,
                }}
              >
                <div className="flex flex-col gap-1">
                  {items.map((item) => {
                    const isActive = activeId === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleScrollTo(item.id)}
                        className="flex w-full items-center justify-between rounded-xl px-4 py-3 text-right text-xs font-bold transition-all"
                        style={{
                          backgroundColor: isActive
                            ? `color-mix(in srgb, ${accentColor} 12%, transparent)`
                            : "transparent",
                          color: isActive
                            ? textColor
                            : `color-mix(in srgb, ${textColor} 65%, transparent)`,
                        }}
                      >
                        <span>{item.label}</span>
                        {isActive && (
                          <Sparkles size={12} style={{ color: accentColor }} />
                        )}
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* --- نمایش نسخه دسکتاپ --- */}
        <div className="hidden md:flex items-center justify-center flex-wrap gap-2 lg:gap-3">
          {items.map((item) => {
            const isActive = activeId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleScrollTo(item.id)}
                className="relative rounded-xl px-4.5 py-2 text-xs lg:text-[13px] font-black transition-all duration-300 focus:outline-none hover:scale-[1.02] active:scale-[0.98]"
                style={{
                  color: isActive
                    ? textColor
                    : `color-mix(in srgb, ${textColor} 60%, transparent)`,
                  backgroundColor: isActive
                    ? `color-mix(in srgb, ${accentColor} 12%, transparent)`
                    : "transparent",
                }}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeTreatmentTabPill"
                    className="absolute inset-0 rounded-xl border border-white/50 shadow-[0_2px_10px_rgba(0,0,0,0.02)] pointer-events-none"
                    style={{
                      borderColor: `color-mix(in srgb, ${accentColor} 20%, transparent)`,
                    }}
                    transition={{ type: "spring", stiffness: 420, damping: 26 }}
                  />
                )}
                <span className="relative z-10 flex items-center gap-1.5">
                  {isActive && (
                    <Sparkles
                      size={11}
                      style={{ color: accentColor }}
                      className="opacity-80"
                    />
                  )}
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
