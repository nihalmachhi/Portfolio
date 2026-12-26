"use client";

import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion, useSpring } from "motion/react";
import { ArrowUpRight } from "@phosphor-icons/react";
import { about } from "@/lib/about";
import Reveal from "./Reveal";

export default function Certificate() {
  const reduceMotion = useReducedMotion();
  const [previewOpen, setPreviewOpen] = useState(false);
  const [glarePosition, setGlarePosition] = useState({ x: 50, y: 50 });
  const interactionRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pointerInside = useRef(false);
  const firstTouchHandled = useRef(false);
  const rotateX = useSpring(0, { stiffness: 180, damping: 24, mass: 0.7 });
  const rotateY = useSpring(0, { stiffness: 180, damping: 24, mass: 0.7 });
  const certificate = about.certifications[0];

  const cancelClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = null;
  };

  const closeSoon = () => {
    cancelClose();
    closeTimer.current = setTimeout(() => {
      const focusInside = interactionRef.current?.contains(document.activeElement) ?? false;
      if (!pointerInside.current && !focusInside) setPreviewOpen(false);
    }, 140);
  };

  useEffect(() => () => cancelClose(), []);

  useEffect(() => {
    if (!previewOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setPreviewOpen(false);
        firstTouchHandled.current = false;
      }
    };
    const onOutsidePointerDown = (event: PointerEvent) => {
      if (event.pointerType !== "touch") return;
      if (!interactionRef.current?.contains(event.target as Node)) {
        setPreviewOpen(false);
        firstTouchHandled.current = false;
      }
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onOutsidePointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onOutsidePointerDown);
    };
  }, [previewOpen]);

  const handleCardPointerMove = (event: ReactPointerEvent<HTMLAnchorElement>) => {
    if (reduceMotion || event.pointerType === "touch") return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
    const y = Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height));
    rotateX.set((0.5 - y) * 16);
    rotateY.set((x - 0.5) * 16);
    setGlarePosition({ x: x * 100, y: y * 100 });
  };

  const resetTilt = () => {
    rotateX.set(0);
    rotateY.set(0);
    setGlarePosition({ x: 50, y: 50 });
  };

  const transition = reduceMotion
    ? { duration: 0.12, ease: "easeOut" as const }
    : { type: "spring" as const, stiffness: 250, damping: 22, mass: 0.7 };

  return (
    <Reveal>
      {about.certifications.map((item) => (
        <section key={item.title} aria-label={item.label} className="relative">
          <div
            ref={interactionRef}
            className="relative z-20"
            onPointerLeave={() => {
              pointerInside.current = false;
              closeSoon();
            }}
            onFocusCapture={() => {
              cancelClose();
              setPreviewOpen(true);
            }}
            onBlurCapture={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget as Node | null)) closeSoon();
            }}
          >
            <AnimatePresence>
              {previewOpen && (
                <motion.div
                  key="certificate-preview"
                  className="absolute bottom-full left-0 z-50 w-[400px] max-w-[calc(100vw-32px)] pb-3"
                  initial={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.94, y: 12 }}
                  animate={reduceMotion ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
                  exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 8 }}
                  transition={transition}
                  onPointerEnter={() => {
                    pointerInside.current = true;
                    cancelClose();
                  }}
                  onPointerLeave={() => {
                    pointerInside.current = false;
                    closeSoon();
                  }}
                >
                  <motion.a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${item.title} certificate verification`}
                    className="relative block overflow-hidden rounded-[10px] shadow-[0_18px_48px_rgba(20,24,32,0.28)] outline-none focus-visible:ring-2 focus-visible:ring-[#24272d] focus-visible:ring-offset-2"
                    onPointerMove={handleCardPointerMove}
                    onPointerLeave={resetTilt}
                    style={reduceMotion ? undefined : { rotateX, rotateY, transformPerspective: 1000 }}
                  >
                    <Image
                      src={item.image}
                      alt={`${item.title} certificate awarded to Nihal Machhi by Anthropic Academy`}
                      width={1584}
                      height={1224}
                      sizes="(max-width: 432px) calc(100vw - 32px), 400px"
                      className="block h-auto w-full"
                    />
                    {!reduceMotion && (
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0"
                        style={{
                          background: `radial-gradient(circle at ${glarePosition.x}% ${glarePosition.y}%, rgba(255,255,255,0.18), transparent 42%)`,
                        }}
                      />
                    )}
                  </motion.a>
                </motion.div>
              )}
            </AnimatePresence>

            <div
              className="flex items-baseline justify-between gap-4"
              onPointerEnter={() => {
                pointerInside.current = true;
                cancelClose();
                setPreviewOpen(true);
              }}
            >
              <div>
                <p className="text-[11px] text-[#5f6775]">{item.label}</p>
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-block text-[20px] outline-none hover:underline focus-visible:rounded-sm focus-visible:ring-2 focus-visible:ring-[#24272d]"
                  onClick={(event) => {
                    const isTouch = window.matchMedia("(hover: none) and (pointer: coarse)").matches;
                    if (isTouch && !firstTouchHandled.current) {
                      event.preventDefault();
                      firstTouchHandled.current = true;
                      setPreviewOpen(true);
                    }
                  }}
                >
                  {item.title}
                </a>
              </div>
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-1 text-[13px] text-[#5f6775] outline-none hover:text-[#24272d] focus-visible:rounded-sm focus-visible:ring-2 focus-visible:ring-[#24272d]"
              >
                View certificate
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>
            <p className="mt-2 text-[14px] leading-[22px] text-[#5f6775]">{item.description}</p>
          </div>
        </section>
      ))}
    </Reveal>
  );
}
