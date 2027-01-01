/* eslint-disable @next/next/no-img-element */

import { getMediaUrl } from "@/lib/cms";
import type { Media } from "@/types/cms";

type PageHeroProps = {
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  image?: Media;
  imageMobile?: Media;
  imageAlt?: string;
};

export function PageHero({
  eyebrow,
  title,
  subtitle,
  image,
  imageMobile,
  imageAlt,
}: PageHeroProps) {
  const desktopImageUrl = getMediaUrl(image);
  const mobileImageUrl = getMediaUrl(imageMobile);

  return (
    <section className="relative overflow-hidden bg-[var(--color-black)] pt-32 text-[var(--color-cream)] md:pt-36">
      {desktopImageUrl ? (
        <img
          src={desktopImageUrl}
          alt={imageAlt || title || "دکتر سهیل تواهن"}
          className="absolute inset-0 hidden h-full w-full object-cover opacity-38 md:block"
        />
      ) : null}

      {mobileImageUrl || desktopImageUrl ? (
        <img
          src={mobileImageUrl || desktopImageUrl}
          alt={imageAlt || title || "دکتر سهیل تواهن"}
          className="absolute inset-0 h-full w-full object-cover opacity-36 md:hidden"
        />
      ) : null}

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(181,165,139,0.28),transparent_34%),linear-gradient(90deg,rgba(0,0,0,0.94),rgba(0,0,0,0.68),rgba(0,0,0,0.26))]" />
      <div className="absolute inset-x-6 top-28 h-px bg-gradient-to-l from-transparent via-white/20 to-transparent md:inset-x-14" />

      <div className="container-soft relative z-10 flex min-h-[56vh] items-end pb-14 md:min-h-[64vh] md:pb-16">
        <div className="max-w-5xl">
          {eyebrow ? (
            <p className="mb-4 inline-flex rounded-full border border-white/15 bg-white/8 px-4 py-2 text-xs font-black tracking-[0.16em] text-[var(--color-sand)] backdrop-blur">
              {eyebrow}
            </p>
          ) : null}

          <h1 className="font-display text-4xl font-black leading-[1.15] tracking-[-0.055em] md:text-7xl">
            {title}
          </h1>

          {subtitle ? (
            <p className="mt-6 max-w-3xl text-base font-bold leading-9 text-white/70 md:text-xl md:leading-10">
              {subtitle}
            </p>
          ) : null}
        </div>
      </div>
    </section>
  );
}
