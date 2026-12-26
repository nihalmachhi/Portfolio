"use client";
import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
export default function Cursor() {
  const x = useMotionValue(-50), y = useMotionValue(-50);
  const sx = useSpring(x, { stiffness: 900, damping: 50 }), sy = useSpring(y, { stiffness: 900, damping: 50 });
  const [big, setBig] = useState(false);
  useEffect(() => {
    const move = (e: PointerEvent) => { x.set(e.clientX - 9); y.set(e.clientY - 9); setBig(!!(e.target as Element).closest("a,button,li")); };
    addEventListener("pointermove", move);
    return () => removeEventListener("pointermove", move);
  }, [x, y]);
  return <motion.div aria-hidden style={{ x: sx, y: sy }} animate={{ scale: big ? 1.8 : 1 }} className="dot pointer-events-none fixed left-0 top-0 z-50 size-[18px] rounded-full bg-white mix-blend-difference" />;
}
