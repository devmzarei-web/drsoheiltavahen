import { BreadcrumbJsonLd } from "@/components/seo/BreadcrumbJsonLd";
import { GalleryCasesList } from "@/components/site/GalleryCasesList";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { getCollection, getGlobal } from "@/lib/cms";
import { buildMetadata } from "@/lib/seo";
import type {
  CollectionResponse,
  FooterSettings,
  GalleryCase,
  HeaderSettings,
  Page,
  Service,
  SiteSettings,
} from "@/types/cms";

export async function generateMetadata() {
  const pageResponse = await getCollection<CollectionResponse<Page>>(
    "pages",
    "where[slug][equals]=gallery&where[status][equals]=published&limit=1&depth=1",
  ).catch(() => ({ docs: [] }));

  const page = pageResponse.docs[0];

  return buildMetadata({
    title:
      page?.seo?.title ||
      page?.hero?.title ||
      page?.title ||
      "نمونه‌کارهای دندانپزشکی",
    description:
      page?.seo?.description ||
      page?.hero?.subtitle ||
      "مشاهده نمونه‌کارهای قبل و بعد درمان‌های دندانپزشکی و زیبایی لبخند توسط دکتر سهیل تواهن.",
    image: page?.seo?.image || page?.hero?.image,
    path: "/gallery",
  });
}

export default async function GalleryPage() {
  const [
    siteSettings,
    headerSettings,
    footerSettings,
    servicesResponse,
    galleryResponse,
    pageResponse,
  ] = await Promise.all([
    getGlobal<SiteSettings>("site-settings"),
    getGlobal<HeaderSettings>("header-settings"),
    getGlobal<FooterSettings>("footer-settings"),
    getCollection<CollectionResponse<Service>>(
      "services",
      "where[status][equals]=published&sort=order&limit=50&depth=1",
    ),
    getCollection<CollectionResponse<GalleryCase>>(
      "gallery-cases",
      "where[status][equals]=published&sort=order&limit=100&depth=2",
    ),
    getCollection<CollectionResponse<Page>>(
      "pages",
      "where[slug][equals]=gallery&where[status][equals]=published&limit=1&depth=1",
    ),
  ]);

  const page = pageResponse.docs[0];

  return (
    <main className="bg-[#F8F5EE]">
      <BreadcrumbJsonLd
        items={[
          { name: "خانه", path: "/" },
          { name: "نمونه‌کارها", path: "/gallery" },
        ]}
      />

      <div className="relative">
        <Header
          siteSettings={siteSettings}
          headerSettings={headerSettings}
          services={servicesResponse.docs}
        />

        <PageHero
          eyebrow="نمونه‌کارها"
          title={page?.hero?.title || page?.title || "نمونه‌کارهای کلینیک"}
          subtitle={
            page?.hero?.subtitle ||
            "نمونه‌هایی از درمان‌های زیبایی، تخصصی و بازسازی لبخند توسط دکتر سهیل تواهن."
          }
          image={page?.hero?.image}
          imageMobile={page?.hero?.imageMobile}
          imageAlt={page?.hero?.imageAlt}
        />
      </div>

      <section className="py-16 md:py-20">
        <div className="container-soft">
          <Reveal>
            <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div className="text-right">
                <p className="mb-1.5 text-xs font-black text-[#B5A58B]">
                  گالری درمان‌ها
                </p>
                <h1 className="font-display text-2xl font-black leading-tight text-[#000000] md:text-4xl">
                  قبل و بعد درمان‌ها
                </h1>
              </div>

              <p className="max-w-xl text-xs font-medium leading-relaxed text-[#5E554A] text-right opacity-90">
                خط وسط تصویر را جابه‌جا کنید تا نتیجه قبل و بعد درمان را به صورت
                زنده مقایسه و بررسی کنید.
              </p>
            </div>
          </Reveal>

          <GalleryCasesList cases={galleryResponse.docs} />
        </div>
      </section>

      <Footer siteSettings={siteSettings} footerSettings={footerSettings} />
    </main>
  );
}
