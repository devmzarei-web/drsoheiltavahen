import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarDays } from "lucide-react";
import { ArticleBlocksRenderer } from "@/components/site/ArticleBlocksRenderer";
import { BackToTop } from "@/components/site/BackToTop";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { SmoothScrollProvider } from "@/components/site/SmoothScrollProvider";
import { getCollection, getGlobal } from "@/lib/cms";
import { buildMetadata } from "@/lib/seo";
import type {
  Article,
  CollectionResponse,
  FooterSettings,
  HeaderSettings,
  Media,
  Service,
  SiteSettings,
} from "@/types/cms";

type Params = Promise<{ slug: string }>;

type ResolvedServiceOrArticle =
  | { kind: "article"; article: Article; service?: Service }
  | { kind: "service-summary"; service: Service }
  | null;

async function resolveBySlug(slug: string): Promise<ResolvedServiceOrArticle> {
  const servicesResponse = await getCollection<CollectionResponse<Service>>(
    "services",
    `where[slug][equals]=${encodeURIComponent(slug)}&where[status][equals]=published&limit=1&depth=2`,
  );

  const service = servicesResponse.docs[0];
  if (service) {
    if (service.linkedArticle && typeof service.linkedArticle === "object") {
      return { kind: "article", article: service.linkedArticle, service };
    }
    return { kind: "service-summary", service };
  }

  const articlesResponse = await getCollection<CollectionResponse<Article>>(
    "articles",
    `where[slug][equals]=${encodeURIComponent(slug)}&limit=1&depth=2`,
  );

  const article = articlesResponse.docs[0];
  if (article) {
    return { kind: "article", article };
  }

  return null;
}

export async function generateMetadata({ params }: { params: Params }) {
  const { slug } = await params;
  const resolved = await resolveBySlug(slug);

  if (!resolved) return {};

  if (resolved.kind === "article") {
    const { article, service } = resolved;
    return buildMetadata({
      title:
        article.seo?.title ||
        service?.seo?.title ||
        `${article.title} | دکتر سهیل تواهن`,
      description:
        article.seo?.description ||
        service?.seo?.description ||
        service?.shortDescription ||
        "جزئیات کامل درمان‌های دندانپزشکی در مطب تخصصی دکتر سهیل تواهن.",
      image:
        (article.seo?.image as Media | undefined) ||
        (article.hero?.image as Media | undefined) ||
        service?.heroImage,
      path: `/services/${slug}`,
    });
  }

  const { service } = resolved;
  return buildMetadata({
    title: service.seo?.title || `${service.title || "درمان تخصصی"} | دکتر سهیل تواهن`,
    description:
      service.seo?.description ||
      service.shortDescription ||
      "آشنایی با خدمات تخصصی دندانپزشکی در کلینیک دکتر سهیل تواهن.",
    image: service.seo?.image || service.heroImage,
    path: `/services/${slug}`,
  });
}

export default async function DynamicArticleSinglePage({
  params,
}: {
  params: Params;
}) {
  const { slug } = await params;
  const resolved = await resolveBySlug(slug);

  if (!resolved) {
    notFound();
  }

  const [siteSettings, headerSettings, footerSettings, headerServicesResponse] =
    await Promise.all([
      getGlobal<SiteSettings>("site-settings").catch(() => null),
      getGlobal<HeaderSettings>("header-settings").catch(() => null),
      getGlobal<FooterSettings>("footer-settings").catch(() => null),
      getCollection<CollectionResponse<Service>>(
        "services",
        "where[status][equals]=published&sort=order&limit=50",
      ),
    ]);

  const headerServices = headerServicesResponse.docs || [];

  if (resolved.kind === "service-summary") {
    const { service } = resolved;
    const bgColor = service.visual?.backgroundColor || "#F9F5ED";
    const surfaceColor = service.visual?.surfaceColor || "#FFF8EF";
    const textColor = service.visual?.textColor || "#11100E";
    const mutedTextColor = service.visual?.mutedTextColor || "#7E6A52";
    const accentColor = service.visual?.accentColor || "#B89C82";
    const ctaBg = service.visual?.darkSectionBackgroundColor || "#11100E";
    const ctaText = service.visual?.darkSectionTextColor || "#F9F5ED";

    return (
      <SmoothScrollProvider>
        <Header
          siteSettings={siteSettings!}
          headerSettings={headerSettings!}
          services={headerServices}
        />

        <main
          className="selection:bg-black selection:text-white"
          style={{ backgroundColor: bgColor }}
        >
          <PageHero
            eyebrow={service.isAesthetic ? "درمان زیبایی دندان" : "درمان تخصصی"}
            title={service.title || "خدمات دندانپزشکی"}
            subtitle={service.shortDescription}
            image={service.heroImage}
          />

          <section className="container-soft max-w-5xl mx-auto px-6 lg:px-12 py-20">
            <Reveal>
              <div
                className="rounded-[2rem] border p-8 md:p-12 shadow-lg"
                style={{
                  backgroundColor: surfaceColor,
                  borderColor: `color-mix(in srgb, ${accentColor} 22%, transparent)`,
                }}
              >
                <p
                  className="text-xs font-black tracking-wider mb-3"
                  style={{ color: accentColor }}
                >
                  معرفی درمان
                </p>
                <h2
                  className="font-display text-2xl md:text-4xl font-black mb-6"
                  style={{ color: textColor }}
                >
                  {service.title}
                </h2>
                {service.shortDescription && (
                  <p
                    className="text-base md:text-lg font-medium leading-loose text-justify whitespace-pre-line mb-10"
                    style={{ color: mutedTextColor }}
                  >
                    {service.shortDescription}
                  </p>
                )}

                <div
                  className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 rounded-[1.5rem] p-6 md:p-8"
                  style={{ backgroundColor: ctaBg, color: ctaText }}
                >
                  <div>
                    <p className="font-display text-xl font-black mb-1">
                      نیاز به مشاوره یا رزرو نوبت برای این درمان دارید؟
                    </p>
                    <p className="text-sm opacity-80">
                      زمان مناسب مراجعه خود را به صورت آنلاین انتخاب کنید تا تیم کلینیک با شما هماهنگ کند.
                    </p>
                  </div>
                  <Link
                    href="/appointment"
                    className="luxury-button inline-flex shrink-0 items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-black"
                    style={{ backgroundColor: ctaText, color: ctaBg }}
                  >
                    <CalendarDays size={17} />
                    رزرو نوبت مشاوره
                    <ArrowLeft size={16} />
                  </Link>
                </div>
              </div>
            </Reveal>
          </section>

          <BackToTop accentColor={accentColor} bgColor={textColor} />
        </main>

        <Footer siteSettings={siteSettings!} footerSettings={footerSettings!} />
      </SmoothScrollProvider>
    );
  }

  const { article } = resolved;
  const bgColor = article.visual?.backgroundColor || "#F9F5ED";
  const surfaceColor = article.visual?.surfaceColor || "#FFF8EF";
  const textColor = article.visual?.textColor || "#11100E";
  const mutedTextColor = article.visual?.mutedTextColor || "#7E6A52";
  const accentColor = article.visual?.accentColor || "#B89C82";

  return (
    <SmoothScrollProvider>
      <Header
        siteSettings={siteSettings!}
        headerSettings={headerSettings!}
        services={headerServices}
      />

      <main
        className="selection:bg-black selection:text-white"
        style={{ backgroundColor: bgColor }}
      >
        <PageHero
          eyebrow={article.hero?.eyebrow || "جزئیات درمان تخصصی"}
          title={article.hero?.title || article.title}
          subtitle={article.hero?.subtitle}
          image={article.hero?.image as Media}
          imageMobile={article.hero?.imageMobile as Media}
        />

        <div className="container-soft max-w-7xl mx-auto px-6 lg:px-12 py-24">
          <ArticleBlocksRenderer
            blocks={article.articleBlocks}
            palette={{
              backgroundColor: bgColor,
              surfaceColor,
              textColor,
              mutedTextColor,
              accentColor,
            }}
          />
        </div>

        <BackToTop accentColor={accentColor} bgColor={textColor} />
      </main>

      <Footer siteSettings={siteSettings!} footerSettings={footerSettings!} />
    </SmoothScrollProvider>
  );
}
