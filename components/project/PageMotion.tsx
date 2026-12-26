"use client";
import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

export default function PageMotion({ children }: { children: ReactNode }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.main
      className="mx-auto w-full max-w-[762px] px-5 pb-24 pt-10 text-[16px] leading-[26px] text-[#24272d] sm:pt-14"
      initial={reduceMotion ? false : { opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={reduceMotion ? { duration: 0 } : { type: "spring", stiffness: 260, damping: 20 }}
    >
      {children}
    </motion.main>
  );
}
