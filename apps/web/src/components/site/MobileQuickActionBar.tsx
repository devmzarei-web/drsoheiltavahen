"use client";

import Link from "next/link";
import { MessageCircle, Phone } from "lucide-react";
import type { SiteSettings, SocialLink } from "@/types/cms";

type MobileQuickActionBarProps = {
  siteSettings?: SiteSettings | null;
  socialLinks?: SocialLink[];
};

const buildWhatsappHref = (
  whatsapp?: string,
  socialLinks: SocialLink[] = [],
): string => {
  const fromSocial = socialLinks.find(
    (link) => link.platform === "whatsapp" && link.url,
  )?.url;
  if (fromSocial) return fromSocial;

  if (!whatsapp) return "";
  const cleaned = whatsapp.replace(/[^0-9]/g, "");
  if (!cleaned) return "";
  const normalized = cleaned.startsWith("0")
    ? `98${cleaned.slice(1)}`
    : cleaned;
  return `https://wa.me/${normalized}`;
};

export function MobileQuickActionBar({
  siteSettings,
  socialLinks = [],
}: MobileQuickActionBarProps) {
  const phone = siteSettings?.contact?.phone?.trim() || "06153220202";
  const whatsappHref = buildWhatsappHref(
    siteSettings?.contact?.whatsapp,
    socialLinks,
  );

  return (
    <div
      dir="rtl"
      className="pointer-events-none fixed inset-x-0 bottom-0 z-40 px-3 pb-[max(0.85rem,env(safe-area-inset-bottom))] md:hidden"
    >
      <div className="pointer-events-auto mx-auto flex max-w-md items-center gap-2 rounded-full border border-white/25 bg-[#11100E]/88 p-1.5 shadow-[0_18px_45px_rgba(0,0,0,0.35)] backdrop-blur-xl">
        <a
          href={`tel:${phone}`}
          className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#F8F5EE] px-4 py-3 text-xs font-black text-[#11100E] shadow-sm transition active:scale-[0.98]"
        >
          <Phone size={15} className="shrink-0" />
          <span>تماس مستقیم</span>
        </a>

        {whatsappHref ? (
          <a
            href={whatsappHref}
            target="_blank"
            rel="noreferrer"
            className="flex flex-1 items-center justify-center gap-2 rounded-full border border-[#B5A58B]/40 bg-[#B5A58B]/20 px-4 py-3 text-xs font-black text-[#F8F5EE] transition active:scale-[0.98]"
          >
            <MessageCircle size={15} className="shrink-0 text-[#D8B47C]" />
            <span>مشاوره واتساپ</span>
          </a>
        ) : (
          <Link
            href="/contact"
            className="flex flex-1 items-center justify-center gap-2 rounded-full border border-[#B5A58B]/40 bg-[#B5A58B]/20 px-4 py-3 text-xs font-black text-[#F8F5EE] transition active:scale-[0.98]"
          >
            <MessageCircle size={15} className="shrink-0 text-[#D8B47C]" />
            <span>تماس با کلینیک</span>
          </Link>
        )}
      </div>
    </div>
  );
}
