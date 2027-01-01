"use client";

import { motion } from "framer-motion";

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "down" | "left" | "right" | "none";
  scaleEffect?: boolean;
};

export function Reveal({
  children,
  className = "",
  delay = 0,
  direction = "up",
  scaleEffect = true,
}: RevealProps) {
  const getDirectionOffset = () => {
    switch (direction) {
      case "up":
        return { y: 60, x: 0 };
      case "down":
        return { y: -60, x: 0 };
      case "left":
        return { x: 80, y: 0 };
      case "right":
        return { x: -80, y: 0 };
      default:
        return { x: 0, y: 0 };
    }
  };

  const offset = getDirectionOffset();

  return (
    <motion.div
      initial={{
        opacity: 0,
        filter: "blur(20px)",
        scale: scaleEffect ? 0.9 : 1,
        rotate: scaleEffect ? -2 : 0,
        ...offset,
      }}
      whileInView={{
        opacity: 1,
        filter: "blur(0px)",
        scale: 1,
        rotate: 0,
        x: 0,
        y: 0,
      }}
      viewport={{
        once: true,
        amount: 0.12,
        margin: "0px 0px -40px 0px",
      }}
      transition={{
        type: "spring",
        stiffness: 40,
        damping: 14,
        mass: 1.2,
        delay: delay / 1000,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
