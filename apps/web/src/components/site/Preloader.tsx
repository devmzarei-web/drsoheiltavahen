"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function Preloader() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Lock scrolling while loading
    document.body.style.overflow = "hidden";

    // Simulate asset loading (or hook into actual router/image load states)
    const timer = setTimeout(() => {
      setIsLoading(false);
      document.body.style.overflow = "";
    }, 2200);

    return () => {
      clearTimeout(timer);
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          className="fixed inset-0 z-[10000] flex flex-col items-center justify-center bg-[#0A0A0A]"
          initial={{ y: "0%" }}
          exit={{
            y: "-100%",
            transition: { duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.2 },
          }}
        >
          {/* Continuous Line Tooth Logo Reveal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative flex items-center justify-center"
          >
            <svg
              width="80"
              height="80"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#B5A58B" // Luxury Accent
              strokeWidth="1"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="drop-shadow-[0_0_15px_rgba(181,165,139,0.3)]"
            >
              <motion.path
                d="M12 5.5C12 5.5 9.5 3 7 3C4.5 3 3 5.5 3.5 8.5L4.5 16C5 18.5 8 18.5 9 16L10.5 12C11.5 10 12.5 10 13.5 12L15 16C16 18.5 19 18.5 19.5 16L20.5 8.5C21 5.5 19.5 3 17 3C14.5 3 12 5.5 12 5.5Z"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.8, ease: "easeInOut" }}
              />
            </svg>
          </motion.div>

          <motion.div
            className="mt-8 h-[1px] w-48 overflow-hidden bg-white/10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <motion.div
              className="h-full bg-[#B5A58B]"
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
