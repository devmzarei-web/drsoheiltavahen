"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const SESSION_KEY = "tavahen_intro_seen";

export function Preloader() {
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const alreadySeen = window.sessionStorage.getItem(SESSION_KEY) === "1";

    if (prefersReduced || alreadySeen) {
      return;
    }

    window.sessionStorage.setItem(SESSION_KEY, "1");
    document.body.style.overflow = "hidden";

    const startFrame = window.requestAnimationFrame(() => {
      setIsLoading(true);
    });

    const timer = window.setTimeout(() => {
      setIsLoading(false);
      document.body.style.overflow = "";
    }, 1150);

    return () => {
      window.cancelAnimationFrame(startFrame);
      window.clearTimeout(timer);
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          className="fixed inset-0 z-[10000] flex flex-col items-center justify-center bg-[#0A0908]"
          initial={{ y: "0%" }}
          exit={{
            y: "-100%",
            transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] },
          }}
        >
          {/* Continuous Line Tooth Logo Reveal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="relative flex items-center justify-center"
          >
            <svg
              width="72"
              height="72"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#C5A880"
              strokeWidth="1"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="drop-shadow-[0_0_18px_rgba(197,168,128,0.32)]"
            >
              <motion.path
                d="M12 5.5C12 5.5 9.5 3 7 3C4.5 3 3 5.5 3.5 8.5L4.5 16C5 18.5 8 18.5 9 16L10.5 12C11.5 10 12.5 10 13.5 12L15 16C16 18.5 19 18.5 19.5 16L20.5 8.5C21 5.5 19.5 3 17 3C14.5 3 12 5.5 12 5.5Z"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.9, ease: "easeInOut" }}
              />
            </svg>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-5 text-[11px] font-bold tracking-[0.34em] text-[#C5A880]/90 uppercase"
            dir="ltr"
          >
            DR. SOHEIL TAVAHEN
          </motion.p>

          <motion.div
            className="mt-5 h-[1px] w-40 overflow-hidden bg-white/10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <motion.div
              className="h-full bg-[#C5A880]"
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: 0.85, ease: "easeInOut" }}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
