"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
export default function Nav() {
  const path = usePathname();
  return (<nav className="sticky top-0 z-20 flex justify-center gap-[5px] pt-[21px] text-[15px]">
    <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-20 bg-gradient-to-b from-[#f9f9f7] via-[#f9f9f7]/80 to-transparent backdrop-blur-md [mask-image:linear-gradient(#000_55%,transparent)]" />
    {[["/", "Home"], ["/about", "About"]].map(([href, label]) => (
      <Link key={href} href={href} className="relative px-[17px] py-[5px]">
        {(path === href || (href === "/about" && path.startsWith("/about"))) && <motion.span layoutId="pill" transition={{ type: "spring", stiffness: 400, damping: 32 }} className="absolute inset-0 rounded-lg bg-[#e8e8e6]" />}
        <span className="relative">{label}</span></Link>))}
  </nav>);
}
