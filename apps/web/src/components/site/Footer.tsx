import Link from "next/link";
import {
  Clock3,
  ExternalLink,
  Globe,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { getCollection, getMediaUrl } from "@/lib/cms";
import type {
  CollectionResponse,
  FooterSettings,
  SiteSettings,
  SocialLink,
} from "@/types/cms";

type FooterProps = {
  siteSettings?: SiteSettings;
  footerSettings?: FooterSettings;
};

type SmartFooterLinkProps = {
  href?: string;
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
};

const isInternalUrl = (url?: string) => Boolean(url?.startsWith("/"));

const SmartFooterLink = ({
  href,
  children,
  className,
  style,
}: SmartFooterLinkProps) => {
  const url = href || "#";

  if (isInternalUrl(url)) {
    return (
      <Link href={url} className={className} style={style}>
        {children}
      </Link>
    );
  }

  return (
    <a
      href={url}
      className={className}
      style={style}
      target="_blank"
      rel="noreferrer"
    >
      {children}
    </a>
  );
};

const InstagramGlyph = ({ size = 22 }: { size?: number }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
  >
    <rect
      x="3.5"
      y="3.5"
      width="17"
      height="17"
      rx="5"
      stroke="currentColor"
      strokeWidth="1.9"
    />
    <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.9" />
    <circle cx="17.2" cy="6.8" r="1.15" fill="currentColor" />
  </svg>
);

const socialIconMap = {
  instagram: InstagramGlyph,
  whatsapp: MessageCircle,
  telegram: Send,
  youtube: Globe,
  linkedin: Globe,
  aparat: Globe,
  other: Globe,
};

const getSocialLabel = (link: SocialLink) => {
  if (link.title) return link.title;

  switch (link.platform) {
    case "instagram":
      return "اینستاگرام";
    case "whatsapp":
      return "واتساپ";
    case "telegram":
      return "تلگرام";
    case "youtube":
      return "یوتیوب";
    case "linkedin":
      return "لینکدین";
    case "aparat":
      return "آپارات";
    default:
      return "شبکه اجتماعی";
  }
};

async function getSocialLinks() {
  try {
    const response = await getCollection<CollectionResponse<SocialLink>>(
      "social-links",
      "where[active][equals]=true&sort=order&limit=20",
    );

    return response.docs.filter((item) => item.url);
  } catch {
    return [];
  }
}

export async function Footer({ siteSettings, footerSettings }: FooterProps) {
  const doctorName = siteSettings?.brand?.clinicName || "دکتر سهیل تواهن";
  const contact = siteSettings?.contact || {};
  const socialLinks =
    footerSettings?.showSocialLinks === false ? [] : await getSocialLinks();

  const logoUrl = getMediaUrl(
    siteSettings?.brand?.logo || siteSettings?.brand?.darkLogo,
  );
  const logoAlt =
    siteSettings?.brand?.logo?.alt ||
    siteSettings?.brand?.darkLogo?.alt ||
    doctorName;

  const backgroundColor = footerSettings?.backgroundColor || "#000000";
  const surfaceColor =
    footerSettings?.surfaceColor || "rgba(248,245,238,0.055)";
  const textColor = footerSettings?.textColor || "#F8F5EE";
  const mutedTextColor =
    footerSettings?.mutedTextColor || "rgba(248,245,238,0.68)";
  const headingColor = footerSettings?.headingColor || "#FFFFFF";
  const linkColor = footerSettings?.linkColor || "rgba(248,245,238,0.76)";
  const accentColor = footerSettings?.accentColor || "#B5A58B";
  const borderColor = footerSettings?.borderColor || "rgba(248,245,238,0.14)";
  const logoBoxBackgroundColor =
    footerSettings?.logoBoxBackgroundColor || "rgba(248,245,238,0.08)";
  const bottomTextColor =
    footerSettings?.bottomTextColor || "rgba(248,245,238,0.46)";

  const quickLinks =
    footerSettings?.quickLinks && footerSettings.quickLinks.length > 0
      ? footerSettings.quickLinks.map((item) =>
          item.url === "/appointment"
            ? { ...item, label: "تماس با کلینیک", url: "/contact" }
            : item,
        )
      : [
          { label: "خدمات و درمان‌ها", url: "/services" },
          { label: "درمان‌های زیبایی", url: "/aesthetic-treatments" },
          { label: "لبخندهای شما", url: "/gallery" },
          { label: "مقالات آموزشی", url: "/articles" },
          { label: "سوالات پرتکرار", url: "/faqs" },
          { label: "تماس با کلینیک", url: "/contact" },
        ];

  return (
    <footer
      className="relative overflow-hidden py-14 md:py-18"
      style={{
        backgroundColor,
        color: textColor,
      }}
      dir="rtl"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-85"
        style={{
          background: `
            radial-gradient(circle at 50% 0%, rgba(181,165,139,0.12), transparent 34%),
            radial-gradient(circle at 50% 100%, rgba(255,255,255,0.045), transparent 32%),
            linear-gradient(90deg, rgba(0,0,0,0.22), transparent 24%, transparent 76%, rgba(0,0,0,0.22))
          `,
        }}
      />

      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(0,0,0,0.10), transparent 42%, rgba(0,0,0,0.18))",
        }}
      />

      <div className="container-soft relative z-10">
        <div
          className="grid gap-8 rounded-[2.5rem] border p-7 shadow-2xl shadow-black/10 md:p-10 lg:grid-cols-[1.25fr_0.9fr_1fr]"
          style={{
            backgroundColor: surfaceColor,
            borderColor,
          }}
        >
          <div>
            <div className="flex items-center gap-4">
              <div
                className="grid h-16 w-16 shrink-0 place-items-center overflow-hidden rounded-2xl border px-2"
                style={{
                  backgroundColor: logoBoxBackgroundColor,
                  borderColor,
                }}
              >
                {logoUrl ? (
                  <img
                    src={logoUrl}
                    alt={logoAlt}
                    className="max-h-12 w-auto object-contain"
                  />
                ) : (
                  <span
                    className="font-display text-xl font-black"
                    style={{ color: headingColor }}
                  >
                    ت
                  </span>
                )}
              </div>

              <div>
                <p
                  className="font-display text-xl font-black leading-8"
                  style={{ color: headingColor }}
                >
                  {doctorName}
                </p>
                <p
                  className="text-xs font-bold tracking-[0.18em]"
                  style={{ color: mutedTextColor }}
                >
                  DR.SOHEIL TAVAHEN
                </p>
              </div>
            </div>

            <p
              className="mt-6 max-w-xl leading-8"
              style={{ color: mutedTextColor }}
            >
              {footerSettings?.description ||
                "وب‌سایت شخصی دکتر سهیل تواهن برای معرفی درمان‌های تخصصی، درمان‌های زیبایی، درمان‌های عمومی و مسیرهای ارتباطی و رزرو نوبت."}
            </p>

            {socialLinks.length > 0 ? (
              <div className="mt-6 flex flex-wrap gap-3">
                {socialLinks.map((link) => {
                  const Icon = socialIconMap[link.platform || "other"] || Globe;
                  const label = getSocialLabel(link);

                  return (
                    <a
                      key={link.id}
                      href={link.url || "#"}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={label}
                      title={label}
                      className="inline-flex h-11 w-11 items-center justify-center rounded-full border transition hover:-translate-y-0.5"
                      style={{
                        color: accentColor,
                        borderColor,
                        backgroundColor: "rgba(255,255,255,0.045)",
                      }}
                    >
                      <Icon size={19} />
                    </a>
                  );
                })}
              </div>
            ) : null}
          </div>

          <div>
            <p
              className="mb-5 font-display text-lg font-black"
              style={{ color: headingColor }}
            >
              دسترسی سریع
            </p>

            <div className="grid grid-cols-2 gap-3 text-sm">
              {quickLinks.map((link) => {
                const url = link.url || "#";

                return (
                  <SmartFooterLink
                    key={`${link.label}-${url}`}
                    href={url}
                    className="group inline-flex min-w-0 items-center justify-between gap-2 rounded-2xl border px-3 py-3 font-extrabold transition hover:-translate-y-0.5 sm:px-4"
                    style={{
                      color: linkColor,
                      borderColor,
                      backgroundColor: "rgba(255,255,255,0.035)",
                    }}
                  >
                    <span className="min-w-0 truncate">{link.label}</span>
                    {!isInternalUrl(url) ? (
                      <ExternalLink
                        size={14}
                        className="shrink-0"
                        style={{ color: accentColor }}
                      />
                    ) : null}
                  </SmartFooterLink>
                );
              })}
            </div>
          </div>

          <div>
            <p
              className="mb-5 font-display text-lg font-black"
              style={{ color: headingColor }}
            >
              تماس و هماهنگی
            </p>

            <div className="grid gap-3 text-sm">
              {contact.phone ? (
                <a
                  className="inline-flex items-center gap-3 rounded-2xl border px-4 py-3 font-extrabold transition hover:-translate-y-0.5"
                  href={`tel:${contact.phone}`}
                  style={{
                    color: linkColor,
                    borderColor,
                    backgroundColor: "rgba(255,255,255,0.035)",
                  }}
                >
                  <Phone size={17} style={{ color: accentColor }} />
                  <span>{contact.phone}</span>
                </a>
              ) : null}

              {contact.email ? (
                <a
                  className="inline-flex items-center gap-3 rounded-2xl border px-4 py-3 font-extrabold transition hover:-translate-y-0.5"
                  href={`mailto:${contact.email}`}
                  style={{
                    color: linkColor,
                    borderColor,
                    backgroundColor: "rgba(255,255,255,0.035)",
                  }}
                >
                  <Mail size={17} style={{ color: accentColor }} />
                  <span>{contact.email}</span>
                </a>
              ) : null}

              {contact.address ? (
                <p
                  className="inline-flex items-start gap-3 rounded-2xl border px-4 py-3 leading-8"
                  style={{
                    color: mutedTextColor,
                    borderColor,
                    backgroundColor: "rgba(255,255,255,0.035)",
                  }}
                >
                  <MapPin
                    className="mt-1 shrink-0"
                    size={17}
                    style={{ color: accentColor }}
                  />
                  <span>{contact.address}</span>
                </p>
              ) : null}

              {footerSettings?.showWorkingHours !== false &&
              contact.workingHours ? (
                <p
                  className="inline-flex items-start gap-3 rounded-2xl border px-4 py-3 leading-8"
                  style={{
                    color: mutedTextColor,
                    borderColor,
                    backgroundColor: "rgba(255,255,255,0.035)",
                  }}
                >
                  <Clock3
                    className="mt-1 shrink-0"
                    size={17}
                    style={{ color: accentColor }}
                  />
                  <span className="whitespace-pre-line">
                    {contact.workingHours}
                  </span>
                </p>
              ) : null}
            </div>
          </div>
        </div>

        <div
          className="mt-8 flex flex-col justify-between gap-4 border-t pt-6 text-sm md:flex-row md:items-center"
          style={{
            borderColor,
            color: bottomTextColor,
          }}
        >
          <p>
            {footerSettings?.legalText || "تمام حقوق این وب‌سایت محفوظ است."}
          </p>

          <a
            href="https://devzarei.ir/fa.html"
            target="_blank"
            rel="noreferrer"
            className="font-extrabold transition hover:-translate-y-0.5"
            style={{
              color: accentColor,
            }}
          >
            طراحی و توسعه توسط محمدعلی زارعی
          </a>
        </div>
      </div>
    </footer>
  );
}
