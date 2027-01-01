"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, HelpCircle } from "lucide-react";
import type { FAQ } from "@/types/cms";

type FAQListProps = {
  faqs: FAQ[];
};

export function FAQList({ faqs }: FAQListProps) {
  const [activeCategory, setActiveCategory] = useState("all");
  const [openId, setOpenId] = useState<string | null>(faqs[0]?.id || null);

  const categories = useMemo(() => {
    const uniqueCategories = Array.from(
      new Set(faqs.map((faq) => faq.category?.trim()).filter(Boolean)),
    ) as string[];
    return uniqueCategories;
  }, [faqs]);

  const filteredFaqs = useMemo(() => {
    if (activeCategory === "all") return faqs;
    return faqs.filter((faq) => faq.category === activeCategory);
  }, [activeCategory, faqs]);

  const handleCategoryChange = (category: string) => {
    setActiveCategory(category);
    const firstFaq =
      category === "all"
        ? faqs[0]
        : faqs.find((faq) => faq.category === category);
    setOpenId(firstFaq?.id || null);
  };

  if (faqs.length === 0) {
    return (
      <div
        className="rounded-[1.5rem] border border-white/10 p-8 text-center shadow-lg backdrop-blur-md"
        style={{ background: "rgba(255,255,255,0.02)" }}
        dir="rtl"
      >
        <h2 className="font-display text-xl font-black text-white">
          هنوز سوالی ثبت نشده است
        </h2>
        <p className="mt-2 text-xs font-medium text-neutral-400">
          سوالات پرتکرار را از پنل مدیریت سیستم اضافه کنید.
        </p>
      </div>
    );
  }

  return (
    <div dir="rtl" className="w-full max-w-4xl mx-auto px-1">
      {/* Premium Sliding Navigation Menu */}
      <div className="mb-8 flex flex-wrap gap-2 justify-start border-b border-white/5 pb-4">
        <button
          type="button"
          onClick={() => handleCategoryChange("all")}
          className="relative rounded-full px-4 py-2 text-xs font-black transition-colors duration-300 transform-gpu focus:outline-none select-none"
          style={{ color: activeCategory === "all" ? "#09090b" : "#a3a3a3" }}
        >
          {activeCategory === "all" && (
            <motion.div
              layoutId="activeCategoryPill"
              className="absolute inset-0 rounded-full bg-white shadow-md shadow-white/5"
              transition={{ type: "spring", stiffness: 380, damping: 30 }}
            />
          )}
          <span className="relative z-10">همه سوالات</span>
        </button>

        {categories.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => handleCategoryChange(category)}
            className="relative rounded-full px-4 py-2 text-xs font-black transition-colors duration-300 transform-gpu focus:outline-none select-none"
            style={{
              color: activeCategory === category ? "#09090b" : "#a3a3a3",
            }}
          >
            {activeCategory === category && (
              <motion.div
                layoutId="activeCategoryPill"
                className="absolute inset-0 rounded-full bg-white shadow-md shadow-white/5"
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
              />
            )}
            <span className="relative z-10">{category}</span>
          </button>
        ))}
      </div>

      {/* Accordion Core Module Stack */}
      <div className="grid gap-2.5">
        <AnimatePresence mode="popLayout">
          {filteredFaqs.map((faq) => {
            const isOpen = openId === faq.id;

            return (
              <motion.article
                layout
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                key={faq.id}
                className="overflow-hidden rounded-[1.25rem] border border-white/5 shadow-sm transition-shadow duration-300 hover:shadow-md transform-gpu"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(255,255,255,0.02) 0%, rgba(255,255,255,0.005) 100%)",
                  backdropFilter: "blur(12px)",
                  WebkitBackdropFilter: "blur(12px)",
                }}
              >
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : faq.id)}
                  className="flex w-full items-center justify-between gap-5 px-5 py-4 text-right group"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-white/20 transition-colors duration-300 group-hover:text-white/40">
                      <HelpCircle size={16} />
                    </span>
                    <span className="font-display text-sm font-black leading-snug text-neutral-100 transition-colors duration-300 group-hover:text-white md:text-base">
                      {faq.question}
                    </span>
                  </div>

                  <span
                    className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-white/5 text-neutral-400 transition-all duration-300 group-hover:border-white/10 group-hover:text-white"
                    style={{
                      backgroundColor: "rgba(255,255,255,0.02)",
                      transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                    }}
                  >
                    <ChevronDown size={14} />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{
                        height: { duration: 0.3, ease: [0.16, 1, 0.3, 1] },
                        opacity: { duration: 0.2 },
                      }}
                    >
                      <div className="border-t border-white/5 px-5 pb-5 pt-3 pr-9">
                        {faq.category && activeCategory === "all" && (
                          <span className="mb-2.5 inline-flex rounded-full bg-white/5 px-2.5 py-1 text-[10px] font-black text-neutral-400 tracking-wide">
                            {faq.category}
                          </span>
                        )}

                        <p className="whitespace-pre-line text-xs font-medium leading-relaxed text-neutral-300 antialiased max-w-3xl">
                          {faq.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.article>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
}
