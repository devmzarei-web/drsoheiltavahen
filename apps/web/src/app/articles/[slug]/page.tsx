import { notFound } from "next/navigation";
import { ArticleBlocksRenderer } from "@/components/site/ArticleBlocksRenderer";
import { BackToTop } from "@/components/site/BackToTop";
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
  Media,
  Service,
  SiteSettings,
} from "@/types/cms";

type Params = Promise<{ slug: string }>;

async function fetchArticleBySlug(slug: string): Promise<Article | null> {
  const articlesResponse = await getCollection<CollectionResponse<Article>>(
    "articles",
    `where[slug][equals]=${encodeURIComponent(slug)}&limit=1&depth=2`,
  );

  return articlesResponse.docs[0] || null;
}

export async function generateMetadata({ params }: { params: Params }) {
  const { slug } = await params;
  const article = await fetchArticleBySlug(slug);

  if (!article) return {};

  return buildMetadata({
    title: article.seo?.title || `${article.title} | دکتر سهیل تواهن`,
    description:
      article.seo?.description ||
      "مقالات و راهنماهای تخصصی دندانپزشکی کلینیک دکتر سهیل تواهن.",
    image:
      (article.seo?.image as Media | undefined) ||
      (article.hero?.image as Media | undefined),
    path: `/articles/${slug}`,
    type: "article",
  });
}

export default async function StandaloneArticlePage({
  params,
}: {
  params: Params;
}) {
  const { slug } = await params;
  const article = await fetchArticleBySlug(slug);

  if (!article) {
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
          eyebrow={article.hero?.eyebrow || "مقاله تخصصی"}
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
