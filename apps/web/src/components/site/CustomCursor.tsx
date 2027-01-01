"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring, useVelocity, useTransform, AnimatePresence } from "framer-motion";

export function CustomCursor() {
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  // Track raw mouse coordinates
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  // Premium, heavier physics for a luxury glide feel
  const springConfig = { damping: 32, stiffness: 220, mass: 0.2 };
  const smoothX = useSpring(cursorX, springConfig);
  const smoothY = useSpring(cursorY, springConfig);

  // Velocity tracking for stretch and rotation
  const vx = useVelocity(smoothX);
  const vy = useVelocity(smoothY);

  const speed = useTransform([vx, vy], (latest) => {
    const valX = Number(latest[0]) || 0;
    const valY = Number(latest[1]) || 0;
    return Math.sqrt(valX * valX + valY * valY);
  });

  const angle = useTransform([vx, vy], (latest) => {
    const valX = Number(latest[0]) || 0;
    const valY = Number(latest[1]) || 0;
    if (Math.abs(valX) < 15 && Math.abs(valY) < 15) return 0;
    return (Math.atan2(valY, valX) * 180) / Math.PI;
  });

  // Calculate dynamic stretch (scaleX increases with speed, scaleY decreases slightly)
  const dynamicScaleX = useTransform(speed, [0, 800, 2500], [1, 1.22, 1.38]);
  const dynamicScaleY = useTransform(speed, [0, 800, 2500], [1, 0.88, 0.72]);

  useEffect(() => {
    // Force hide the native default cursor across the entire site
    const style = document.createElement("style");
    style.innerHTML = `
      * {
        cursor: none !important;
      }
    `;
    document.head.appendChild(style);

    // Track mouse movements
    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    // Detect hover states on interactive elements
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName.toLowerCase() === "a" ||
        target.tagName.toLowerCase() === "button" ||
        target.closest("a") ||
        target.closest("button")
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener("mousemove", moveCursor);
    window.addEventListener("mouseover", handleMouseOver);

    return () => {
      document.head.removeChild(style);
      window.removeEventListener("mousemove", moveCursor);
      window.removeEventListener("mouseover", handleMouseOver);
    };
  }, [cursorX, cursorY, isVisible]);

  // Completely disable custom cursor on touch devices
  if (
    typeof window !== "undefined" &&
    window.matchMedia("(pointer: coarse)").matches
  ) {
    return null;
  }

  return (
    <motion.div
      className="fixed top-0 left-0 z-[9999] pointer-events-none flex items-center justify-center mix-blend-difference"
      style={{
        x: smoothX,
        y: smoothY,
        translateX: "-50%",
        translateY: "-50%",
        rotate: angle,
        scaleX: dynamicScaleX,
        scaleY: dynamicScaleY,
        color: "#FAF9F5", // Matches refined ivory theme
      }}
      animate={{
        scale: isHovering ? 1.75 : 1,
        opacity: isVisible ? 1 : 0,
      }}
      transition={{ type: "spring", stiffness: 350, damping: 22 }}
    >
      <AnimatePresence>
        {isHovering && (
          <motion.div
            key="magnetic-glow-ring"
            initial={{ width: 4, height: 4, opacity: 0 }}
            animate={{ width: 42, height: 42, opacity: 1 }}
            exit={{ width: 4, height: 4, opacity: 0 }}
            transition={{ type: "spring", stiffness: 320, damping: 20 }}
            className="absolute rounded-full border border-[#C5A880] bg-[#C5A880]/12"
            style={{ mixBlendMode: "normal" }}
          />
        )}
      </AnimatePresence>

      {/* Premium Continuous-Line Tooth SVG */}
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={isHovering ? "0.8" : "1.4"} // Thins out elegantly when scaled up
        strokeLinecap="round"
        strokeLinejoin="round"
        className={`transition-all duration-500 ease-out ${
          isHovering
            ? "drop-shadow-[0_0_15px_rgba(197,168,128,0.85)] scale-[0.66] opacity-80"
            : "drop-shadow-[0_0_5px_rgba(197,168,128,0.35)]"
        }`}
      >
        <path d="M12 5.5C12 5.5 9.5 3 7 3C4.5 3 3 5.5 3.5 8.5L4.5 16C5 18.5 8 18.5 9 16L10.5 12C11.5 10 12.5 10 13.5 12L15 16C16 18.5 19 18.5 19.5 16L20.5 8.5C21 5.5 19.5 3 17 3C14.5 3 12 5.5 12 5.5Z" />
      </svg>
    </motion.div>
  );
}
