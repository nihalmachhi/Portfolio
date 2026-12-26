"use client";
import { motion } from "motion/react";
export default function Template({ children }: { children: React.ReactNode }) {
  return <motion.main initial={{ opacity: 0, filter: "blur(6px)" }} animate={{ opacity: 1, filter: "blur(0px)" }} transition={{ duration: .7, delay: .4 }}>{children}</motion.main>;
}
