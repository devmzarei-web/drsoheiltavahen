/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { ArrowLeft, Sparkles } from "lucide-react";
import { ArticleBlocksRenderer } from "@/components/site/ArticleBlocksRenderer";
import { BackToTop } from "@/components/site/BackToTop";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { SmoothScrollProvider } from "@/components/site/SmoothScrollProvider";
import { TreatmentNav } from "@/components/site/TreatmentNav";
import { getCollection, getGlobal, getMediaUrl } from "@/lib/cms";
import { buildMetadata } from "@/lib/seo";
import type {
  CollectionResponse,
  FooterSettings,
  HeaderSettings,
  Media,
  Page,
  Service,
  SiteSettings,
} from "@/types/cms";

export async function generateMetadata() {
  const pagesResponse = await getCollection<CollectionResponse<Page>>(
    "pages",
    "where[template][equals]=services&limit=1",
  );
  const pageData = pagesResponse.docs[0];

  return buildMetadata({
    title: pageData?.seo?.title || "خدمات و درمان‌ها | دکتر سهیل تواهن",
    description:
      pageData?.seo?.description ||
      "آشنایی با تمامی خدمات تخصصی، عمومی و زیبایی دندانپزشکی در کلینیک دکتر سهیل تواهن.",
    image: pageData?.seo?.image,
    path: "/services",
  });
}

export default async function ServicesMasterPage() {
  const [
    siteSettings,
    headerSettings,
    footerSettings,
    headerServicesResponse,
    servicesResponse,
    pagesResponse,
  ] = await Promise.all([
    getGlobal<SiteSettings>("site-settings").catch(() => null),
    getGlobal<HeaderSettings>("header-settings").catch(() => null),
    getGlobal<FooterSettings>("footer-settings").catch(() => null),
    getCollection<CollectionResponse<Service>>(
      "services",
      "where[status][equals]=published&sort=order&limit=50",
    ),
    getCollection<CollectionResponse<Service>>(
      "services",
      "where[status][equals]=published&sort=order&limit=100&depth=2",
    ),
    getCollection<CollectionResponse<Page>>(
      "pages",
      "where[template][equals]=services&limit=1",
    ),
  ]);

  const services = servicesResponse.docs || [];
  const headerServices = headerServicesResponse.docs || [];
  const pageContent = pagesResponse.docs[0] || null;

  const navItems = services
    .filter((service) => service.title)
    .map((service) => ({
      id: `treatment-${service.id}`,
      label: service.title as string,
    }));

  const bgColor = pageContent?.visual?.backgroundColor || "#F9F5ED";
  const surfaceColor = pageContent?.visual?.surfaceColor || "#FFF8EF";
  const textColor = pageContent?.visual?.textColor || "#11100E";
  const mutedTextColor = pageContent?.visual?.mutedTextColor || "#7E6A52";
  const accentColor = pageContent?.visual?.accentColor || "#B89C82";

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
          eyebrow={pageContent?.hero?.eyebrow || "کلینیک تخصصی دندانپزشکی"}
          title={pageContent?.hero?.title || "خدمات و درمان‌ها"}
          subtitle={pageContent?.hero?.subtitle}
          image={pageContent?.hero?.image as Media}
          imageMobile={pageContent?.hero?.imageMobile as Media}
        />

        <TreatmentNav
          items={navItems}
          accentColor={accentColor}
          surfaceColor={surfaceColor}
          textColor={textColor}
        />

        <div className="container-soft max-w-7xl mx-auto px-6 lg:px-12 py-16 flex flex-col">
          {services.map((service, index) => {
            const heroImageUrl = getMediaUrl(service.heroImage);
            const isEven = index % 2 === 0;

            const hasDedicatedPage =
              Boolean(service.slug) && !service.slug?.startsWith("inline-");

            const linkedArticle =
              service.linkedArticle && typeof service.linkedArticle === "object"
                ? service.linkedArticle
                : null;
            const articleBlocks = linkedArticle?.articleBlocks || [];

            return (
              <div key={service.id}>
                <section
                  id={`treatment-${service.id}`}
                  className="scroll-mt-48 relative flex flex-col w-full"
                >
                  {/* --- 1. ZIGZAG INTRO (Image + Summary) --- */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center w-full">
                    <Reveal
                      className={`w-full flex justify-center order-1 ${isEven ? "lg:col-span-5 lg:order-1" : "lg:col-span-5 lg:order-2"}`}
                    >
                      <div className="relative w-full max-w-md aspect-[4/3] rounded-[2rem] overflow-hidden shadow-xl ring-1 ring-black/5 group">
                        {heroImageUrl ? (
                          <img
                            src={heroImageUrl}
                            alt={service.title || "درمان"}
                            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                          />
                        ) : (
                          <div
                            className="w-full h-full flex items-center justify-center opacity-20"
                            style={{ backgroundColor: surfaceColor }}
                          >
                            <Sparkles
                              size={48}
                              style={{ color: accentColor }}
                            />
                          </div>
                        )}
                      </div>
                    </Reveal>

                    <div
                      className={`w-full flex flex-col order-2 ${isEven ? "lg:col-span-7 lg:order-2" : "lg:col-span-7 lg:order-1"}`}
                    >
                      <Reveal>
                        <h2
                          className="font-display text-4xl md:text-5xl font-black mb-6"
                          style={{ color: textColor }}
                        >
                          {service.title}
                        </h2>
                        <p
                          className="text-lg md:text-xl font-medium leading-loose text-justify mb-8"
                          style={{ color: mutedTextColor }}
                        >
                          {service.shortDescription}
                        </p>

                        {hasDedicatedPage && (
                          <Link
                            href={`/services/${service.slug}`}
                            className="inline-flex items-center self-start gap-3 rounded-full px-8 py-4 text-sm font-black transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                            style={{
                              backgroundColor: textColor,
                              color: bgColor,
                            }}
                          >
                            مطالعه جزئیات کامل این درمان
                            <ArrowLeft size={18} />
                          </Link>
                        )}
                      </Reveal>
                    </div>
                  </div>

                  {/* --- 2. INLINE BLOCKS (Long Text, FAQs, Media) --- */}
                  {!hasDedicatedPage && articleBlocks.length > 0 && (
                    <div className="w-full mt-20 lg:mt-28">
                      <ArticleBlocksRenderer
                        blocks={articleBlocks}
                        palette={{
                          backgroundColor: bgColor,
                          surfaceColor,
                          textColor,
                          mutedTextColor,
                          accentColor,
                        }}
                      />
                    </div>
                  )}
                </section>

                {index !== services.length - 1 && (
                  <Reveal className="w-full max-w-3xl mx-auto flex items-center justify-center py-20 md:py-28 opacity-40">
                    <div
                      className="flex-1 h-px"
                      style={{ backgroundColor: accentColor }}
                    />
                    <div className="mx-6">
                      <Sparkles size={16} style={{ color: accentColor }} />
                    </div>
                    <div
                      className="flex-1 h-px"
                      style={{ backgroundColor: accentColor }}
                    />
                  </Reveal>
                )}
              </div>
            );
          })}
        </div>

        <BackToTop accentColor={accentColor} bgColor={textColor} />
      </main>

      <Footer siteSettings={siteSettings!} footerSettings={footerSettings!} />
    </SmoothScrollProvider>
  );
}
