import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { GeistSans } from "geist/font/sans";
import { MotionConfig } from "motion/react";
import Nav from "@/components/Nav";
import Cursor from "@/components/Cursor";
import { me } from "@/lib/data";
import "./globals.css";
export const metadata: Metadata = { title: `${me.name} · ${me.role}`, description: me.intro };
export default function Layout({ children }: { children: React.ReactNode }) {
  return (<html lang="en" className={GeistSans.className}><body>
    <MotionConfig reducedMotion="user"><Cursor /><Nav />{children}</MotionConfig>
    <Analytics />
  </body></html>);
}
