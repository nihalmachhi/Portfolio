"use client";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import type { WorkItem } from "@/lib/data";

export default function WorkCard({ project }: { project: WorkItem }) {
  const reduceMotion = useReducedMotion();

  return (
    <Link
      href={`/work/${project.slug}`}
      aria-label={`View ${project.title} case study`}
      className="block rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-[#24272d] focus-visible:ring-offset-4"
    >
      <motion.article
        className="w-[454px] shrink-0 max-[600px]:w-[85vw]"
        whileHover={reduceMotion ? undefined : { y: -2 }}
        transition={{ duration: 0.18, ease: "easeOut" }}
      >
        <div className={`relative aspect-video w-full overflow-hidden rounded-xl bg-[#f2f2f2] shadow-[0_8px_24px_rgba(24,31,38,0.10)] ${project.slug === "routemesh" ? "border border-white/70 shadow-[0_12px_30px_rgba(24,31,38,0.16)] ring-1 ring-black/10" : ""}`}>
          <Image
            src={project.image}
            alt={`${project.title} project cover`}
            fill
            sizes="(max-width: 600px) 85vw, 454px"
            className="object-cover"
          />
        </div>
        <h3 className="mt-[14px] flex items-center gap-2 text-[18px] leading-6 text-[#24272d]">
          {project.title}
        </h3>
        <p className="mt-1 text-[15px] leading-[22px] text-[#5f6775]">{project.role} · {project.year}</p>
      </motion.article>
    </Link>
  );
}
