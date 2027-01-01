"use client";

/* eslint-disable @next/next/no-img-element */

import Link from "next/link";
import { ChevronDown, Phone } from "lucide-react";
import { useEffect, useState } from "react";
import { motion, AnimatePresence, useScroll, useSpring, useMotionValue } from "framer-motion";
import { getMediaUrl } from "@/lib/cms";
import type {
  HeaderSettings,
  NavigationChild,
  NavigationItem,
  Service,
  SiteSettings,
} from "@/types/cms";

type HeaderProps = {
  siteSettings?: SiteSettings;
  headerSettings?: HeaderSettings;
  services?: Service[];
};

type SmartLinkProps = {
  href?: string;
  children: React.ReactNode;
  className?: string;
  onClick?: (
    e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>,
  ) => void;
};

const fallbackServices: NavigationChild[] = [
  { label: "کامپوزیت", url: "/services/composite" },
  { label: "لمینت", url: "/services/laminate" },
  { label: "بلیچینگ", url: "/services/bleaching" },
  { label: "ایمپلنت", url: "/services/implant" },
  { label: "درمان ریشه", url: "/services/root-canal" },
];

const isInternalUrl = (url?: string) => Boolean(url?.startsWith("/"));

const cleanText = (value?: string, fallback = "") => {
  const text = value?.trim();
  return text || fallback;
};

const SmartLink = ({ href, children, className, onClick }: SmartLinkProps) => {
  const url = href || "#";

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (onClick) {
      onClick(e);
    }
  };

  if (isInternalUrl(url)) {
    return (
      <Link href={url} className={className} onClick={handleClick}>
        {children}
      </Link>
    );
  }

  return (
    <a
      href={url}
      className={className}
      target="_blank"
      rel="noreferrer"
      onClick={handleClick}
    >
      {children}
    </a>
  );
};

const getHeaderShellClass = (
  maxWidth?: HeaderSettings["maxWidth"],
  isScrolled?: boolean,
) => {
  const heightClass = isScrolled ? "h-20" : "h-24";

  if (maxWidth === "full") {
    return `flex ${heightClass} w-full items-center justify-between gap-6 px-5 text-[var(--color-header-text)] md:px-10 xl:px-14 2xl:px-20 transition-all duration-300`;
  }

  return `mx-auto flex ${heightClass} w-full max-w-[1920px] items-center justify-between gap-6 px-5 text-[var(--color-header-text)] md:px-10 xl:px-14 2xl:px-16 transition-all duration-300`;
};

const getServiceChildren = (services: Service[]): NavigationChild[] => {
  const serviceItems = services
    .filter((service) => service.slug && service.title)
    .map((service) => ({
      id: service.id,
      label: service.title,
      url: `/services/${service.slug}`,
    }));

  return serviceItems.length > 0 ? serviceItems : fallbackServices;
};

const shouldUseServicesSource = (item: NavigationItem) => {
  return item.childrenSource === "services";
};

const getDropdownItems = (
  item: NavigationItem,
  services: Service[],
): NavigationChild[] => {
  if (shouldUseServicesSource(item)) {
    return getServiceChildren(services);
  }

  return item.children?.filter((child) => child.label && child.url) || [];
};

const NavItem = ({
  item,
  services,
  isScrolled,
  hoveredIndex,
  setHoveredIndex,
  index,
}: {
  item: NavigationItem;
  services: Service[];
  isScrolled: boolean;
  hoveredIndex: number | null;
  setHoveredIndex: (idx: number | null) => void;
  index: number;
}) => {
  const dropdownItems = getDropdownItems(item, services);
  const hasDropdown = dropdownItems.length > 0;
  const label = cleanText(item.label, "لینک");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  return (
    <div
      className="relative flex h-full items-center"
      onMouseEnter={() => {
        setHoveredIndex(index);
        setIsDropdownOpen(true);
      }}
      onMouseLeave={() => {
        setHoveredIndex(null);
        setIsDropdownOpen(false);
      }}
    >
      <SmartLink
        href={item.url}
        className="header-text-shadow font-display relative z-10 inline-flex items-center gap-1.5 px-3.5 py-2 text-[14px] font-bold tracking-tight text-white/90 transition duration-300 hover:text-white"
      >
        <span>{label}</span>
        {hasDropdown ? (
          <motion.div
            animate={{ rotate: isDropdownOpen ? 180 : 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
          >
            <ChevronDown size={14} strokeWidth={2} />
          </motion.div>
        ) : null}
      </SmartLink>

      {hoveredIndex === index && (
        <motion.div
          layoutId="navHoverPill"
          className="absolute inset-x-0 h-10 rounded-full bg-white/15 backdrop-blur-2xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ type: "spring", stiffness: 380, damping: 30 }}
        />
      )}

      <AnimatePresence>
        {hasDropdown && isDropdownOpen && (
          <motion.div
            initial={{ opacity: 0, y: 15, scale: 0.95, filter: "blur(4px)" }}
            animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: 10, scale: 0.95, filter: "blur(4px)" }}
            transition={{ type: "spring", stiffness: 400, damping: 28 }}
            className={`absolute right-0 z-50 w-max min-w-72 pt-4 ${
              isScrolled ? "top-[54px]" : "top-[68px]"
            }`}
          >
            <div className="header-dropdown rounded-[1.7rem] border border-white/40 bg-white/70 p-3 shadow-[0_32px_64px_rgba(0,0,0,0.2)] backdrop-blur-3xl">
              <div className="grid gap-1">
                {dropdownItems.map((child) => (
                  <SmartLink
                    key={`${child.label}-${child.url}`}
                    href={child.url}
                    className="header-dropdown-item block rounded-2xl px-4 py-3 text-sm font-medium transition duration-200"
                  >
                    {child.label}
                  </SmartLink>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const MobileNavItem = ({
  item,
  services,
  onClose,
}: {
  item: NavigationItem;
  services: Service[];
  onClose: () => void;
}) => {
  const dropdownItems = getDropdownItems(item, services);
  const hasDropdown = dropdownItems.length > 0;
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="rounded-[1.4rem] border border-white/10 bg-white/[0.055] p-2 relative z-50">
      {hasDropdown ? (
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="flex w-full items-center justify-between rounded-2xl px-4 py-3 font-display text-base font-bold text-white cursor-pointer select-none"
        >
          <span>{item.label}</span>
          <motion.div animate={{ rotate: isOpen ? 180 : 0 }}>
            <ChevronDown size={16} />
          </motion.div>
        </button>
      ) : (
        <SmartLink
          href={item.url}
          onClick={onClose}
          className="flex w-full items-center justify-between rounded-2xl px-4 py-3 font-display text-base font-bold text-white cursor-pointer"
        >
          <span>{item.label}</span>
        </SmartLink>
      )}

      <AnimatePresence>
        {hasDropdown && isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="grid gap-1 overflow-hidden px-2 pb-2 relative z-50"
          >
            {dropdownItems.map((child) => (
              <SmartLink
                key={`${child.label}-${child.url}`}
                href={child.url}
                onClick={onClose}
                className="rounded-2xl px-4 py-3 text-sm font-medium text-white/75 transition hover:bg-white/10 hover:text-white cursor-pointer block"
              >
                {child.label}
              </SmartLink>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const MagneticWrapper = ({ children }: { children: React.ReactNode }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 120, damping: 15 });
  const springY = useSpring(y, { stiffness: 120, damping: 15 });

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const clientX = e.clientX - rect.left - width / 2;
    const clientY = e.clientY - rect.top - height / 2;
    x.set(clientX * 0.22);
    y.set(clientY * 0.22);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x: springX, y: springY }}
      whileTap={{ scale: 0.96 }}
    >
      {children}
    </motion.div>
  );
};

export function Header({
  siteSettings,
  headerSettings,
  services = [],
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [mobileOpen]);

  const clinicName = cleanText(
    siteSettings?.brand?.clinicName,
    "دکتر سهیل تواهن",
  );
  const brandSubtitle = cleanText(
    headerSettings?.brandSubtitle,
    "Dr.Soheil Tavahen",
  );
  const phone = siteSettings?.contact?.phone?.trim() || "06153220202";
  const navigation = headerSettings?.navigation || [];
  const rawAppointmentUrl = cleanText(
    headerSettings?.appointmentButtonUrl,
    "/contact",
  );
  const appointmentUrl =
    rawAppointmentUrl === "/appointment" ? "/contact" : rawAppointmentUrl;
  const rawAppointmentLabel = cleanText(
    headerSettings?.appointmentButtonLabel,
    "تماس با کلینیک",
  );
  const appointmentLabel =
    rawAppointmentUrl === "/appointment" || rawAppointmentLabel === "رزرو نوبت"
      ? "تماس با کلینیک"
      : rawAppointmentLabel;
  const logoUrl = getMediaUrl(siteSettings?.brand?.logo);
  const logoAlt = siteSettings?.brand?.logo?.alt || clinicName;
  const showBrandText = headerSettings?.showBrandText !== false;

  return (
    <motion.header
      className={`fixed left-0 right-0 top-0 z-50 transition-all duration-500 transform-gpu ${
        isScrolled
          ? "bg-neutral-950/40 backdrop-blur-3xl border-b border-white/10 shadow-[0_16px_40px_rgb(0,0,0,0.3)]"
          : "bg-transparent"
      }`}
    >
      <div
        className={getHeaderShellClass(headerSettings?.maxWidth, isScrolled)}
      >
        <div className="flex min-w-0 flex-1 items-center justify-start gap-8 xl:gap-10 h-full">
          <Link
            href="/"
            className="header-text-shadow flex shrink-0 items-center gap-3 group"
          >
            <motion.div
              whileHover={{ scale: 1.08, rotate: -3 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 400, damping: 15 }}
              className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-xl border border-white/20 bg-white/10 px-2 shadow-lg backdrop-blur-2xl"
            >
              {logoUrl ? (
                <img
                  src={logoUrl}
                  alt={logoAlt}
                  className="max-h-8 w-auto object-contain"
                />
              ) : (
                <span className="grid h-8 w-8 place-items-center rounded-full text-sm font-bold text-white">
                  ت
                </span>
              )}
            </motion.div>

            {showBrandText ? (
              <div className="hidden sm:block text-right">
                <p className="font-display text-sm font-bold leading-tight text-white transition-colors duration-300 group-hover:text-amber-200">
                  {clinicName}
                </p>
                <p className="mt-0.5 text-[10px] font-medium tracking-wider text-white/60 uppercase">
                  {brandSubtitle}
                </p>
              </div>
            ) : null}
          </Link>

          <nav className="hidden min-w-0 items-center justify-start gap-3 lg:flex h-full">
            {navigation.map((item, idx) => (
              <NavItem
                key={`${item.label}-${item.url}`}
                item={item}
                services={services}
                isScrolled={isScrolled}
                hoveredIndex={hoveredIndex}
                setHoveredIndex={setHoveredIndex}
                index={idx}
              />
            ))}
          </nav>
        </div>

        <div className="flex shrink-0 items-center justify-end gap-4 h-full">
          {phone ? (
            <motion.a
              whileHover={{ scale: 1.05, y: -1 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
              href={`tel:${phone}`}
              className="header-text-shadow hidden h-11 items-center justify-center rounded-full border border-white/20 bg-white/15 px-5 font-display text-xs font-medium text-white backdrop-blur-2xl transition hover:bg-white/25 xl:inline-flex shadow-[0_8px_20px_rgb(0,0,0,0.1)]"
              dir="ltr"
            >
              <Phone size={12} className="mr-2 opacity-70" />
              <span>{phone}</span>
            </motion.a>
          ) : null}

          {headerSettings?.showAppointmentButton ? (
            <div className="relative">
              <MagneticWrapper>
                <SmartLink
                  href={appointmentUrl}
                  className="hidden h-11 items-center gap-2 rounded-full border border-white/30 bg-white px-5 font-display text-xs font-bold !text-[#1c1816] shadow-xl md:inline-flex shimmer-sweep-btn"
                >
                  <Phone size={13} />
                  <span>{appointmentLabel}</span>
                </SmartLink>
              </MagneticWrapper>
            </div>
          ) : null}

          <button
            type="button"
            onClick={() => setMobileOpen((value) => !value)}
            className="header-text-shadow inline-flex h-11 items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 text-xs font-bold text-white backdrop-blur-md lg:hidden cursor-pointer"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "بستن منو" : "باز کردن منو"}
          >
            <div className="flex flex-col gap-[4px] w-4 justify-center items-center h-4">
              <motion.span
                animate={
                  mobileOpen ? { rotate: 45, y: 5 } : { rotate: 0, y: 0 }
                }
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="w-4 h-[2px] bg-white rounded-full block"
              />
              <motion.span
                animate={mobileOpen ? { opacity: 0 } : { opacity: 1 }}
                transition={{ duration: 0.15 }}
                className="w-4 h-[2px] bg-white rounded-full block"
              />
              <motion.span
                animate={
                  mobileOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }
                }
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="w-4 h-[2px] bg-white rounded-full block"
              />
            </div>
            <span>منو</span>
          </button>
        </div>
      </div>

      <motion.div
        className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-amber-400 via-amber-200 to-amber-500 origin-[0%]"
        style={{ scaleX }}
      />

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[9999] bg-black/75 p-4 pt-28 backdrop-blur-md lg:hidden flex items-start justify-center pointer-events-auto"
          >
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              transition={{ type: "spring", stiffness: 350, damping: 25 }}
              className="mobile-menu-panel w-full mx-auto flex max-h-[calc(100vh-8rem)] max-w-lg flex-col overflow-hidden rounded-[2rem] border border-white/12 bg-black/95 p-6 shadow-2xl relative z-[99999]"
            >
              <div className="mb-6 flex items-center justify-between gap-4 p-2 border-b border-white/5 pb-4">
                <div className="text-right">
                  <p className="font-display text-base font-bold text-white">
                    {clinicName}
                  </p>
                  <p className="text-xs font-medium text-neutral-400 mt-0.5">
                    {brandSubtitle}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/12 bg-white/10 text-white cursor-pointer"
                  aria-label="بستن منو"
                >
                  <div className="relative w-4 h-4 flex items-center justify-center">
                    <span className="w-4 h-[2px] bg-white rounded-full block absolute rotate-45" />
                    <span className="w-4 h-[2px] bg-white rounded-full block absolute -rotate-45" />
                  </div>
                </button>
              </div>

              <nav className="grid gap-2.5 overflow-y-auto pb-6 relative z-50">
                {navigation.map((item) => (
                  <MobileNavItem
                    key={`${item.label}-${item.url}`}
                    item={item}
                    services={services}
                    onClose={() => setMobileOpen(false)}
                  />
                ))}
              </nav>

              <SmartLink
                href={appointmentUrl}
                onClick={() => setMobileOpen(false)}
                className="mt-auto inline-flex items-center justify-center gap-2 rounded-full bg-white px-5 py-4 text-sm font-bold text-neutral-900 shadow-md cursor-pointer relative z-50 hover:bg-neutral-100 transition"
              >
                <Phone size={16} />
                {appointmentLabel}
              </SmartLink>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
