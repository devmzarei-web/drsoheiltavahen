import { BigScrollCTA } from "@/components/site/BigScrollCTA";
import { ClinicPreview } from "@/components/site/ClinicPreview";
import { FAQPreview } from "@/components/site/FAQPreview";
import { Footer } from "@/components/site/Footer";
import { GalleryPreview } from "@/components/site/GalleryPreview";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { ServicesPreview } from "@/components/site/ServicesPreview";
import { TestimonialsPreview } from "@/components/site/TestimonialsPreview";
import { SmoothScrollProvider } from "@/components/site/SmoothScrollProvider";
import { getCollection, getGlobal } from "@/lib/cms";
import { buildMetadata } from "@/lib/seo";
import type {
  CollectionResponse,
  FAQ,
  FooterSettings,
  GalleryCase,
  HeaderSettings,
  Homepage,
  PatientTestimonial,
  Service,
  SiteSettings,
} from "@/types/cms";

const numberOrDefault = (value: unknown, fallback: number) => {
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
};

export async function generateMetadata() {
  const homepage = await getGlobal<Homepage>("homepage");

  return buildMetadata({
    title: homepage.seo?.title,
    description: homepage.seo?.description,
    image: homepage.seo?.image || homepage.hero?.imageDesktop,
    path: "/",
  });
}

export default async function HomePage() {
  const [homepage, siteSettings, headerSettings, footerSettings] =
    await Promise.all([
      getGlobal<Homepage>("homepage"),
      getGlobal<SiteSettings>("site-settings"),
      getGlobal<HeaderSettings>("header-settings"),
      getGlobal<FooterSettings>("footer-settings"),
    ]);

  const mainServicesLimit = numberOrDefault(
    homepage.mainServicesSection?.maxItems,
    12,
  );
  const aestheticServicesLimit = numberOrDefault(
    homepage.aestheticServicesSection?.maxItems,
    8,
  );
  const galleryLimit = numberOrDefault(homepage.gallerySection?.maxItems, 10);
  const testimonialLimit = numberOrDefault(
    homepage.testimonialsSection?.maxItems,
    12,
  );
  const faqLimit = numberOrDefault(homepage.faqSection?.maxItems, 6);

  const [
    headerServicesResponse,
    fullMouthResponse,
    mainServicesResponse,
    aestheticServicesResponse,
    galleryResponse,
    testimonialsResponse,
    faqsResponse,
  ] = await Promise.all([
    getCollection<CollectionResponse<Service>>(
      "services",
      "where[status][equals]=published&sort=order&limit=50",
    ),
    getCollection<CollectionResponse<Service>>(
      "services",
      "where[status][equals]=published&where[showOnHomepage][equals]=true&where[serviceGroup][equals]=full-mouth-reconstruction&sort=order&limit=1",
    ),
    getCollection<CollectionResponse<Service>>(
      "services",
      `where[status][equals]=published&where[showOnHomepage][equals]=true&where[serviceGroup][not_equals]=full-mouth-reconstruction&sort=order&limit=${mainServicesLimit}`,
    ),
    getCollection<CollectionResponse<Service>>(
      "services",
      `where[status][equals]=published&where[showOnHomepage][equals]=true&where[isAesthetic][equals]=true&sort=order&limit=${aestheticServicesLimit}`,
    ),
    getCollection<CollectionResponse<GalleryCase>>(
      "gallery-cases",
      `where[status][equals]=published&where[featured][equals]=true&sort=order&limit=${galleryLimit}&depth=2`,
    ),
    getCollection<CollectionResponse<PatientTestimonial>>(
      "patient-testimonials",
      `where[status][equals]=published&sort=order&limit=${testimonialLimit}&depth=3`,
    ),
    getCollection<CollectionResponse<FAQ>>(
      "faqs",
      `where[status][equals]=published&sort=order&limit=${faqLimit}`,
    ),
  ]);

  return (
    <SmoothScrollProvider>
      <main>
        <div className="relative">
          <Header
            siteSettings={siteSettings}
            headerSettings={headerSettings}
            services={headerServicesResponse.docs}
          />
          <Hero hero={homepage.hero} />
        </div>

        <ClinicPreview
          page={undefined}
          section={{
            ...homepage.fullMouthSection,
            buttonUrl:
              homepage.fullMouthSection?.buttonUrl ||
              (fullMouthResponse.docs[0]?.slug
                ? `/services/${fullMouthResponse.docs[0].slug}`
                : "/services/full-mouth-reconstruction"),
          }}
        />

        {homepage.mainServicesSection?.enabled !== false &&
          mainServicesResponse.docs.length > 0 && (
            <ServicesPreview
              services={mainServicesResponse.docs}
              section={homepage.mainServicesSection}
            />
          )}

        {homepage.aestheticServicesSection?.enabled !== false &&
          aestheticServicesResponse.docs.length > 0 && (
            <ServicesPreview
              services={aestheticServicesResponse.docs}
              section={homepage.aestheticServicesSection}
            />
          )}

        <GalleryPreview
          cases={galleryResponse.docs}
          section={homepage.gallerySection}
        />

        <TestimonialsPreview
          testimonials={testimonialsResponse.docs}
          section={homepage.testimonialsSection}
        />

        <FAQPreview
          faqs={faqsResponse.docs}
          section={homepage.faqSection}
        />

        <BigScrollCTA section={homepage.bigScrollCTA} />

        <Footer siteSettings={siteSettings} footerSettings={footerSettings} />
      </main>
    </SmoothScrollProvider>
  );
}
