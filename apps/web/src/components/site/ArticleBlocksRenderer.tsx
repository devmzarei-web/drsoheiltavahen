/* eslint-disable @next/next/no-img-element */
import { Info, Sparkles } from "lucide-react";
import { getMediaUrl } from "@/lib/cms";
import type { ArticleBlock } from "@/types/cms";
import { Reveal } from "./Reveal";

export type ArticleBlocksPalette = {
  backgroundColor: string;
  surfaceColor: string;
  textColor: string;
  mutedTextColor: string;
  accentColor: string;
};

type ArticleBlocksRendererProps = {
  blocks?: ArticleBlock[];
  palette: ArticleBlocksPalette;
  compact?: boolean;
};

export function ArticleBlocksRenderer({
  blocks = [],
  palette,
  compact = false,
}: ArticleBlocksRendererProps) {
  if (!blocks || blocks.length === 0) return null;

  const {
    backgroundColor: bgColor,
    surfaceColor,
    textColor,
    mutedTextColor,
    accentColor,
  } = palette;

  const stackGap = compact ? "gap-10" : "gap-24";
  const videoMaxHeight = compact ? "max-h-[52vh]" : "max-h-[70vh]";

  return (
    <div className={`w-full flex flex-col ${stackGap}`}>
      {blocks.map((block, bIndex) => {
        if (block.blockType === "textSection") {
          const hasFaqs = Boolean(block.faqs && block.faqs.length > 0);
          const content = (
            <div className={`w-full flex flex-col lg:flex-row ${compact ? "gap-8" : "gap-12 lg:gap-20"}`}>
              <div
                className={`${hasFaqs ? "lg:w-8/12" : "w-full"} pr-5 lg:pr-8 border-r-4`}
                style={{ borderColor: accentColor }}
              >
                {block.subtitle && (
                  <p
                    className="text-xs font-black uppercase tracking-wider mb-3"
                    style={{ color: accentColor }}
                  >
                    {block.subtitle}
                  </p>
                )}
                {block.title && (
                  <h3
                    className={`font-display font-black mb-4 ${compact ? "text-xl md:text-2xl" : "text-3xl mb-6"}`}
                    style={{ color: textColor }}
                  >
                    {block.title}
                  </h3>
                )}
                {block.body && (
                  <p
                    className={`font-medium leading-loose text-justify whitespace-pre-line ${compact ? "text-sm md:text-base" : "text-base md:text-lg"}`}
                    style={{ color: mutedTextColor }}
                  >
                    {block.body}
                  </p>
                )}
              </div>

              {hasFaqs && block.faqs && (
                <div className="lg:w-4/12">
                  <div
                    className={`rounded-[1.75rem] border ${compact ? "p-5" : "p-8 sticky top-32"}`}
                    style={{
                      backgroundColor: surfaceColor,
                      borderColor: `color-mix(in srgb, ${accentColor} 20%, transparent)`,
                    }}
                  >
                    <div
                      className="flex items-center gap-3 mb-5 pb-4 border-b"
                      style={{
                        borderColor: `color-mix(in srgb, ${accentColor} 20%, transparent)`,
                      }}
                    >
                      <div
                        className="w-9 h-9 rounded-full flex items-center justify-center shrink-0"
                        style={{
                          backgroundColor: `color-mix(in srgb, ${accentColor} 20%, transparent)`,
                        }}
                      >
                        <Info size={18} style={{ color: accentColor }} />
                      </div>
                      <h4
                        className="font-display text-lg font-black"
                        style={{ color: textColor }}
                      >
                        سوالات متداول
                      </h4>
                    </div>
                    <div className="flex flex-col gap-4">
                      {block.faqs.map((faq, fIdx) => (
                        <div key={faq.id || fIdx}>
                          <p
                            className="font-bold text-sm mb-1.5"
                            style={{ color: textColor }}
                          >
                            {faq.question}
                          </p>
                          <p
                            className="text-xs leading-relaxed opacity-85"
                            style={{ color: mutedTextColor }}
                          >
                            {faq.answer}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          );

          return compact ? (
            <div key={block.id || bIndex} className="w-full">
              {content}
            </div>
          ) : (
            <Reveal key={block.id || bIndex} className="w-full">
              {content}
            </Reveal>
          );
        }

        if (block.blockType === "mediaSection") {
          const items = block.mediaItems || [];
          if (items.length === 0) return null;

          const content = (
            <div className="w-full flex flex-col items-center">
              {block.title && (
                <div
                  className="w-full mb-6 text-right pr-5 lg:pr-8 border-r-4"
                  style={{ borderColor: accentColor }}
                >
                  <h3
                    className={`font-display font-black ${compact ? "text-xl" : "text-2xl"}`}
                    style={{ color: textColor }}
                  >
                    {block.title}
                  </h3>
                </div>
              )}
              <div className="w-full flex flex-col md:flex-row justify-center items-center gap-6 lg:gap-8">
                {items.map((item, idx) => {
                  const fileUrl = getMediaUrl(item.file);
                  if (!fileUrl) return null;

                  return (
                    <div
                      key={item.id || idx}
                      className={`relative overflow-hidden shadow-lg group rounded-[1.75rem] mx-auto ${
                        item.mediaType === "video"
                          ? "w-fit max-w-full"
                          : "flex-1 w-full"
                      }`}
                    >
                      {item.mediaType === "video" ? (
                        <video
                          src={fileUrl}
                          controls
                          playsInline
                          className={`w-auto h-auto ${videoMaxHeight} mx-auto`}
                          style={{ objectFit: "contain" }}
                        />
                      ) : (
                        <img
                          src={fileUrl}
                          alt={block.title || "تصویر درمان"}
                          className={`w-full h-auto ${videoMaxHeight} object-cover transition-transform duration-1000 group-hover:scale-105`}
                        />
                      )}
                    </div>
                  );
                })}
              </div>
              {block.caption && (
                <p
                  className="mt-4 text-center text-xs font-bold tracking-[0.03em]"
                  style={{ color: mutedTextColor }}
                >
                  {block.caption}
                </p>
              )}
            </div>
          );

          return compact ? (
            <div key={block.id || bIndex} className="w-full">
              {content}
            </div>
          ) : (
            <Reveal key={block.id || bIndex} className="w-full">
              {content}
            </Reveal>
          );
        }

        if (block.blockType === "glassCardsSection") {
          const content = (
            <div className="w-full flex flex-col items-center">
              {block.title && (
                <h3
                  className={`font-display font-black text-center ${compact ? "text-xl md:text-2xl mb-6" : "text-3xl mb-10"}`}
                  style={{ color: textColor }}
                >
                  {block.title}
                </h3>
              )}
              <div className="flex flex-wrap justify-center gap-5 lg:gap-6 w-full">
                {block.cards?.map((card, idx) => (
                  <div
                    key={card.id || idx}
                    className={`w-full sm:w-[calc(50%-0.75rem)] ${compact ? "lg:w-[calc(50%-0.75rem)] p-6" : "lg:w-[calc(33.333%-1.5rem)] max-w-[360px] p-8"} rounded-[1.75rem] border`}
                    style={{
                      backgroundColor: surfaceColor,
                      borderColor: `color-mix(in srgb, ${accentColor} 18%, transparent)`,
                    }}
                  >
                    <div
                      className="mb-5 flex items-center justify-center w-12 h-12 rounded-2xl border"
                      style={{
                        borderColor: `color-mix(in srgb, ${accentColor} 30%, transparent)`,
                        backgroundColor: bgColor,
                      }}
                    >
                      <Sparkles size={18} style={{ color: accentColor }} />
                    </div>
                    <h4
                      className="font-display text-lg font-black mb-2.5"
                      style={{ color: textColor }}
                    >
                      {card.title}
                    </h4>
                    <p
                      className="text-sm font-medium leading-relaxed opacity-90"
                      style={{ color: mutedTextColor }}
                    >
                      {card.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          );

          return compact ? (
            <div key={block.id || bIndex} className="w-full">
              {content}
            </div>
          ) : (
            <Reveal key={block.id || bIndex} className="w-full">
              {content}
            </Reveal>
          );
        }

        return null;
      })}
    </div>
  );
}
