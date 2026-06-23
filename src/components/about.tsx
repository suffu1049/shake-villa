"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useInView,
  useMotionValue,
  animate,
} from "framer-motion";
import { Container } from "@/components/ui/container";
import { Sparkles } from "lucide-react";

/* ── Easing ──────────────────────────────────────────────────────────── */

const EASE_OUT_CUBIC = [0.25, 0.46, 0.45, 0.94] as const;

/* ── Animated Counter ────────────────────────────────────────────────── */

function AnimatedCounter({
  value,
  suffix = "",
  label,
  prefix = "",
}: {
  value: number;
  suffix?: string;
  label: string;
  prefix?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const count = useMotionValue(0);
  const [displayed, setDisplayed] = useState("0");

  useEffect(() => {
    if (!isInView) return;

    const controls = animate(count, value, {
      duration: 2.2,
      ease: EASE_OUT_CUBIC,
      onUpdate: (latest) => {
        setDisplayed(Math.round(latest).toString());
      },
    });

    return () => controls.stop();
  }, [isInView, count, value]);

  return (
    <div ref={ref} className="flex flex-col items-center gap-1.5">
      <span className="font-display text-3xl font-bold tracking-tight text-[#c9a96e] sm:text-4xl">
        {prefix}
        {displayed}
        {suffix}
      </span>
      <span className="text-xs font-medium uppercase tracking-[0.15em] text-[#94a3b8]">
        {label}
      </span>
    </div>
  );
}

/* ── Decorative SVG Line (self-drawing) ──────────────────────────────── */

function DecorativeLine() {
  const svgRef = useRef<SVGSVGElement>(null);
  const isInView = useInView(svgRef, { once: true, margin: "-100px" });

  return (
    <svg
      ref={svgRef}
      className="mx-auto h-16 w-px overflow-visible sm:h-20"
      viewBox="0 0 2 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Top gold dot */}
      <motion.circle
        cx="1"
        cy="1"
        r="3"
        fill="#c9a96e"
        initial={{ opacity: 0, scale: 0 }}
        animate={isInView ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
      />
      {/* Vertical line that draws itself */}
      <motion.line
        x1="1"
        y1="4"
        x2="1"
        y2="76"        stroke="#c9a96e"
                        strokeWidth="1"
        initial={{ pathLength: 0 }}
        animate={isInView ? { pathLength: 1 } : {}}
        transition={{ duration: 1.5, delay: 0.5, ease: EASE_OUT_CUBIC }}
      />
      {/* Bottom glow dot */}
      <motion.circle
        cx="1"
        cy="79"
        r="2"
        fill="#c9a96e"
        opacity={0.4}
        initial={{ opacity: 0, scale: 0 }}
        animate={isInView ? { opacity: 0.4, scale: 1 } : {}}
        transition={{ duration: 0.6, delay: 1.6, ease: "easeOut" }}
      />
    </svg>
  );
}

/* ── Image with 3D perspective ────────────────────────────────────────── */

function ImagePanel() {
  return (
    <div className="relative mx-auto w-full max-w-lg lg:mx-0">
      {/* Decorative border behind image */}
      <motion.div
        className="absolute -right-4 -top-4 hidden h-full w-full rounded-2xl border border-[#c9a96e]/20 bg-[#c9a96e]/5 sm:block"
        style={{ translateZ: -30, transformStyle: "preserve-3d", perspective: 1000 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        initial={{ opacity: 0, scale: 0.95 }}
        transition={{ duration: 0.8, ease: EASE_OUT_CUBIC }}
      />

      {/* Main image wrapper with 3D hover */}
      <motion.div
        className="group relative cursor-pointer"
        style={{ perspective: 1000, transformStyle: "preserve-3d" }}
        whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        initial={{ opacity: 0, y: 40, rotateX: 8 }}
        transition={{ duration: 0.9, ease: EASE_OUT_CUBIC }}
      >
        <motion.div
          className="relative overflow-hidden rounded-2xl shadow-2xl shadow-black/40"
          initial={{ rotateY: -5, rotateX: 2 }}
          whileHover={{ rotateY: 0, rotateX: 0, scale: 1.02 }}
          transition={{ duration: 0.6, ease: EASE_OUT_CUBIC }}
          style={{ transformStyle: "preserve-3d" }}
        >
          {/* Image placeholder — gradient background */}
          <div className="aspect-[4/5] bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#c9a96e]/20 sm:aspect-[3/4]" />

          {/* Overlay gradient */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080c15]/60 via-transparent to-transparent" />

          {/* Decorative corner mark */}
          <div className="pointer-events-none absolute bottom-4 left-4 text-[10px] font-medium uppercase tracking-[0.2em] text-[#c9a96e]/60">
            Est. 2024
          </div>

          {/* Hover shine effect */}
          <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent" />
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}

/* ── Text Content ─────────────────────────────────────────────────────── */

function ContentPanel() {
  return (
    <article className="flex flex-col gap-6 lg:gap-8">
      {/* Label */}
      <motion.span
        className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.25em] text-[#c9a96e]"
        whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        initial={{ opacity: 0, y: 30, rotateX: 10 }}
        transition={{ duration: 0.7, ease: EASE_OUT_CUBIC }}
      >
        <Sparkles className="size-3.5" />
        Our Story
      </motion.span>

      {/* Heading */}
      <motion.h2
        className="font-display text-3xl font-bold leading-tight tracking-tight text-[#f1f5f9] sm:text-4xl md:text-5xl"
        whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        initial={{ opacity: 0, y: 40, rotateX: 10 }}
        transition={{ duration: 0.8, delay: 0.1, ease: EASE_OUT_CUBIC }}
      >
        A Legacy of{" "}
        <span className="bg-gradient-to-r from-[#c9a96e] to-[#e8d5a3] bg-clip-text text-transparent">
          Culinary Artistry
        </span>
      </motion.h2>

      {/* Decorative gold line */}
      <motion.div
        whileInView={{ opacity: 1, scaleX: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        initial={{ opacity: 0, scaleX: 0 }}
        transition={{ duration: 1.2, delay: 0.3, ease: EASE_OUT_CUBIC }}
        className="h-[2px] w-16 origin-left rounded-full bg-[#c9a96e]/60"
      />

      {/* Paragraphs */}
      <div className="space-y-4">
        <motion.p
          className="text-base leading-relaxed text-[#94a3b8] sm:text-lg"
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          initial={{ opacity: 0, y: 30 }}
          transition={{ duration: 0.7, delay: 0.2, ease: EASE_OUT_CUBIC }}
        >
          Born from a passion for the extraordinary, LUMIÈRE brings together
          time-honored French techniques and modern sophistication. Our master
          pâtissiers craft each creation with precision, while our baristas
          transform every cup into an experience.
        </motion.p>
        <motion.p
          className="text-base leading-relaxed text-[#94a3b8] sm:text-lg"
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          initial={{ opacity: 0, y: 30 }}
          transition={{ duration: 0.7, delay: 0.35, ease: EASE_OUT_CUBIC }}
        >
          Step into a world where light meets flavor, and every detail tells a
          story. From the carefully sourced single-origin beans to the delicate
          layers of our signature mille-feuille, we honor tradition while
          embracing innovation.
        </motion.p>
      </div>

      {/* Stats row */}
      <motion.div
        className="mt-4 grid grid-cols-3 gap-4 rounded-2xl border border-[#c9a96e]/10 bg-[#0f172a]/50 p-6 sm:gap-8 sm:p-8"
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        initial={{ opacity: 0, y: 30 }}
        transition={{ duration: 0.7, delay: 0.5, ease: EASE_OUT_CUBIC }}
      >
        <AnimatedCounter value={15} suffix="K+" label="Happy Guests" />
        <AnimatedCounter value={50} suffix="+" label="Signature Blends" />
        <AnimatedCounter value={12} suffix="" label="Awards Won" />
      </motion.div>
    </article>
  );
}

/* ── About Section (Main Export) ──────────────────────────────────────── */

export function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#080c15] py-24 md:py-32"
    >
      {/* Subtle background texture */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(201,169,110,0.03)_0%,transparent_60%)]" />

      <Container>
        {/* Section header */}
        <div className="mb-16 text-center lg:mb-20">
          <motion.span
            className="mb-4 inline-block text-[10px] font-medium uppercase tracking-[0.3em] text-[#c9a96e]/60"
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            initial={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.6, ease: EASE_OUT_CUBIC }}
          >
            About
          </motion.span>
          <DecorativeLine />
        </div>

        {/* Two-column layout */}
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <ImagePanel />
          <ContentPanel />
        </div>
      </Container>
    </section>
  );
}
