"use client";

/* eslint-disable @next/next/no-img-element */

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, BookOpen, Search, Sparkles, X } from "lucide-react";
import { getMediaUrl } from "@/lib/cms";
import type { Article } from "@/types/cms";

type ArticlesHubClientProps = {
  articles: Article[];
};

export function ArticlesHubClient({ articles }: ArticlesHubClientProps) {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const categories = useMemo(() => {
    const counts = new Map<string, number>();
    for (const article of articles) {
      const cat = article.hero?.eyebrow?.trim();
      if (!cat) continue;
      counts.set(cat, (counts.get(cat) || 0) + 1);
    }
    return Array.from(counts.entries()).map(([label, count]) => ({
      label,
      count,
    }));
  }, [articles]);

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return articles.filter((article) => {
      if (
        selectedCategory !== "all" &&
        article.hero?.eyebrow?.trim() !== selectedCategory
      ) {
        return false;
      }

      if (!needle) return true;

      const haystack = [
        article.title,
        article.hero?.title,
        article.hero?.subtitle,
        article.hero?.eyebrow,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      return haystack.includes(needle);
    });
  }, [articles, query, selectedCategory]);

  return (
    <div dir="rtl" className="w-full">
      {/* Search & Category Filter Bar */}
      <div className="mb-10 flex flex-col gap-5 rounded-[1.75rem] border border-[#B5A58B]/25 bg-[#FFF8EF] p-5 sm:p-6 shadow-sm">
        <div className="relative">
          <Search
            size={18}
            className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#9A8463]"
          />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="جستجو در مقالات و راهنماهای درمان (مثلاً ایمپلنت، لمینت، بازسازی)..."
            className="w-full rounded-2xl border border-[#B5A58B]/30 bg-[#F9F5ED] py-3.5 pr-12 pl-11 text-sm font-medium text-[#11100E] outline-none transition placeholder:text-[#7E6A52]/65 focus:border-[#B5A58B]"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="پاک کردن جستجو"
              className="absolute left-3.5 top-1/2 -translate-y-1/2 grid h-7 w-7 place-items-center rounded-full bg-black/5 text-[#5E554A] hover:bg-black/10"
            >
              <X size={14} />
            </button>
          )}
        </div>

        {categories.length > 1 && (
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setSelectedCategory("all")}
              className={`rounded-full px-4 py-2 text-xs font-black transition ${
                selectedCategory === "all"
                  ? "bg-[#11100E] text-[#F9F5ED] shadow-sm"
                  : "border border-[#B5A58B]/30 bg-[#F9F5ED] text-[#5E554A] hover:bg-white"
              }`}
            >
              همه مقالات ({articles.length})
            </button>
            {categories.map((cat) => {
              const active = selectedCategory === cat.label;
              return (
                <button
                  key={cat.label}
                  type="button"
                  onClick={() => setSelectedCategory(cat.label)}
                  className={`rounded-full px-4 py-2 text-xs font-black transition ${
                    active
                      ? "bg-[#11100E] text-[#F9F5ED] shadow-sm"
                      : "border border-[#B5A58B]/30 bg-[#F9F5ED] text-[#5E554A] hover:bg-white"
                  }`}
                >
                  {cat.label} ({cat.count})
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Results Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-[2rem] border border-[#B5A58B]/25 bg-[#FFF8EF] p-12 text-center">
          <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-[#B5A58B]/15 text-[#9A8463]">
            <BookOpen size={24} />
          </div>
          <h2 className="font-display text-xl font-black text-[#11100E]">
            مقاله‌ای با این جستجو پیدا نشد
          </h2>
          <p className="mt-2 text-sm text-[#7E6A52]">
            عبارت دیگری جستجو کنید یا فیلتر دسته‌بندی را روی «همه مقالات» بگذارید.
          </p>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 items-stretch">
          {filtered.map((article) => {
            const coverUrl =
              getMediaUrl(article.hero?.image) ||
              getMediaUrl(article.seo?.image);

            return (
              <Link
                key={article.id}
                href={`/articles/${article.slug}`}
                className="luxury-card group flex h-full flex-col overflow-hidden border border-[#B5A58B]/20 bg-[#FFF8EF]"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#11100E]/5">
                  {coverUrl ? (
                    <img
                      src={coverUrl}
                      alt={article.hero?.title || article.title}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  ) : (
                    <div className="grid h-full w-full place-items-center bg-[#DBCFB6]/40">
                      <Sparkles size={28} className="text-[#9A8463]" />
                    </div>
                  )}

                  {article.hero?.eyebrow && (
                    <span className="absolute right-3 top-3 rounded-full bg-black/60 px-3 py-1 text-[11px] font-bold text-[#F9F5ED] backdrop-blur-md">
                      {article.hero.eyebrow}
                    </span>
                  )}
                </div>

                <div className="flex flex-1 flex-col p-6 text-right">
                  <h2 className="font-display text-lg font-black leading-snug text-[#11100E] group-hover:text-[#7E6A52] transition-colors">
                    {article.hero?.title || article.title}
                  </h2>

                  {article.hero?.subtitle && (
                    <p className="mt-2.5 line-clamp-3 text-xs sm:text-sm font-medium leading-7 text-[#5E554A]">
                      {article.hero.subtitle}
                    </p>
                  )}

                  <div className="mt-auto pt-5">
                    <span className="inline-flex items-center gap-1.5 text-xs font-black text-[#11100E]">
                      مطالعه مقاله
                      <ArrowLeft
                        size={14}
                        className="transition-transform group-hover:-translate-x-1"
                      />
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
