"use client";
import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
export default function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const reduce = useReducedMotion();
  return <motion.section className={`mt-[70px] ${className}`} initial={reduce ? false : { opacity: 0, y: 16 }} whileInView={reduce ? undefined : { opacity: 1, y: 0 }} viewport={{ once: true, amount: .12 }} transition={reduce ? { duration: 0 } : { duration: .5 }}>{children}</motion.section>;
}
