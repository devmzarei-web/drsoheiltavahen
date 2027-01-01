import { getGlobal, getMediaUrl } from "@/lib/cms";
import { buildMetadata } from "@/lib/seo";
import { getThemeStyle } from "@/lib/theme";
import type { SiteSettings, ThemeSettings } from "@/types/cms";
import "./globals.css";
import { DoctorJsonLd } from "@/components/seo/DoctorJsonLd";
import { WebsiteJsonLd } from "@/components/seo/WebsiteJsonLd";
import { CustomCursor } from "@/components/site/CustomCursor";
import { PersianDigitsNormalizer } from "@/components/site/PersianDigitsNormalizer";
import { Preloader } from "@/components/site/Preloader";

export async function generateMetadata() {
  const siteSettings = await getGlobal<SiteSettings>("site-settings").catch(
    () => null,
  );
  const iconUrl = getMediaUrl(
    siteSettings?.brand?.favicon || siteSettings?.brand?.logo,
  );

  return {
    ...buildMetadata({
      title: "دکتر سهیل تواهن | دندانپزشک زیبایی و بازسازی لبخند در آبادان",
      description:
        "وب‌سایت دکتر سهیل تواهن در آبادان؛ معرفی درمان‌های تخصصی، درمان‌های زیبایی، درمان‌های عمومی، بازسازی کامل دهان.",
      path: "/",
    }),
    ...(iconUrl
      ? {
          icons: {
            icon: iconUrl,
            shortcut: iconUrl,
            apple: iconUrl,
          },
        }
      : {}),
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [themeSettings, siteSettings] = await Promise.all([
    getGlobal<ThemeSettings>("theme-settings").catch(() => null),
    getGlobal<SiteSettings>("site-settings").catch(() => null),
  ]);

  return (
    <html lang="fa-IR" dir="rtl">
      <body style={getThemeStyle(themeSettings)}>
        {/* Cinematic Pre-loader executes immediately */}
        <Preloader />
        <PersianDigitsNormalizer />
        <WebsiteJsonLd />
        <DoctorJsonLd siteSettings={siteSettings || undefined} />
        {children}
        {/* نشانگر ماوس اختصاصی در سطح کل سایت */}
        <CustomCursor />
      </body>
    </html>
  );
}
