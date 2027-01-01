import { BreadcrumbJsonLd } from "@/components/seo/BreadcrumbJsonLd";
import { ArticlesHubClient } from "@/components/site/ArticlesHubClient";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { PageHero } from "@/components/site/PageHero";
import { SmoothScrollProvider } from "@/components/site/SmoothScrollProvider";
import { getCollection, getGlobal } from "@/lib/cms";
import { buildMetadata } from "@/lib/seo";
import type {
  Article,
  CollectionResponse,
  FooterSettings,
  HeaderSettings,
  Service,
  SiteSettings,
} from "@/types/cms";

export async function generateMetadata() {
  return buildMetadata({
    title: "مقالات و راهنماهای تخصصی دندانپزشکی | دکتر سهیل تواهن",
    description:
      "مجموعه مقالات آموزشی، راهنمای درمان‌های زیبایی، ایمپلنت، بازسازی کامل دهان و داستان‌های موفقیت بیماران کلینیک دکتر سهیل تواهن.",
    path: "/articles",
  });
}

export default async function ArticlesIndexPage() {
  const [
    siteSettings,
    headerSettings,
    footerSettings,
    servicesResponse,
    articlesResponse,
  ] = await Promise.all([
    getGlobal<SiteSettings>("site-settings").catch(() => undefined),
    getGlobal<HeaderSettings>("header-settings").catch(() => undefined),
    getGlobal<FooterSettings>("footer-settings").catch(() => undefined),
    getCollection<CollectionResponse<Service>>(
      "services",
      "where[status][equals]=published&sort=order&limit=50",
    ).catch(() => ({ docs: [] })),
    getCollection<CollectionResponse<Article>>(
      "articles",
      "sort=-updatedAt&limit=100&depth=1",
    ).catch(() => ({ docs: [] })),
  ]);

  return (
    <SmoothScrollProvider>
      <main className="bg-[#F9F5ED]">
        <BreadcrumbJsonLd
          items={[
            { name: "خانه", path: "/" },
            { name: "مقالات و راهنماها", path: "/articles" },
          ]}
        />

        <Header
          siteSettings={siteSettings}
          headerSettings={headerSettings}
          services={servicesResponse.docs}
        />

        <PageHero
          eyebrow="دانشنامه دندانپزشکی"
          title="مقالات و راهنماهای تخصصی"
          subtitle="آشنایی دقیق‌تر با مراحل درمان، مراقبت‌های قبل و بعد و داستان‌های واقعی بیماران دکتر سهیل تواهن."
        />

        <section className="py-16 md:py-20">
          <div className="container-soft max-w-7xl mx-auto">
            <ArticlesHubClient articles={articlesResponse.docs} />
          </div>
        </section>

        <Footer siteSettings={siteSettings} footerSettings={footerSettings} />
      </main>
    </SmoothScrollProvider>
  );
}
