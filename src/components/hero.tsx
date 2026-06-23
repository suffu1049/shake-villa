"use client";

import { useRef, useState, useEffect } from "react";
import {
  motion,
  useMotionValue,
  useTransform,
  AnimatePresence,
} from "framer-motion";
import {
  Coffee,
  Wine,
  Cake,
  ChevronDown,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import { Container } from "@/components/ui/container";

/* ── Shared easings ──────────────────────────────────────────────────── */

const EASE_OUT_CUBIC = [0.25, 0.46, 0.45, 0.94] as const;

/* ------------------------------------------------------------------ */
/*  Floating 3D Cards                                                  */
/* ------------------------------------------------------------------ */

const floatingCards = [
  {
    Icon: Coffee,
    label: "Espresso",
    delay: 0,
    x: -280,
    y: 80,
    rotate: -8,
  },
  {
    Icon: Wine,
    label: "Wine",
    delay: 1,
    x: 260,
    y: -60,
    rotate: 6,
  },
  {
    Icon: Cake,
    label: "Patisserie",
    delay: 2,
    x: -100,
    y: -200,
    rotate: 12,
  },
];

function FloatingCard({
  Icon,
  label,
  delay,
  x,
  y,
  rotate,
}: (typeof floatingCards)[number]) {
  return (
    <motion.div
      className="absolute hidden lg:block"
      style={{ left: "50%", top: "50%" }}
      initial={{ opacity: 0, scale: 0.6, x: x - 40, y: y + 40 }}
      animate={{
        opacity: 1,
        scale: 1,
        x: x,
        y: y,
      }}
      transition={{
        duration: 1.2,
        delay: delay + 0.8,
        ease: EASE_OUT_CUBIC,
      }}
    >
      {/* Inner card with 3D floating animation */}
      <motion.div
        className="flex items-center gap-3 rounded-2xl border border-[#c9a96e]/20 bg-[#0f172a]/80 px-5 py-3 shadow-xl shadow-black/30 backdrop-blur-xl"
        style={{ rotate, transformStyle: "preserve-3d" }}
        animate={{
          y: [0, -25, 0],
          rotateX: [0, 8, 0],
          rotateY: [0, -6, 0],
          translateZ: [0, 20, 0],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
          delay,
        }}
      >
        <div className="flex size-10 items-center justify-center rounded-xl bg-[#c9a96e]/10">
          <Icon className="size-5 text-[#c9a96e]" />
        </div>
        <span className="text-sm font-medium text-[#f1f5f9]">{label}</span>
      </motion.div>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  Scroll Indicator                                                   */
/* ------------------------------------------------------------------ */

function ScrollIndicator() {
  return (
    <motion.div
      className="absolute bottom-8 left-1/2 z-20 -translate-x-1/2"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 2.5, duration: 0.8 }}
    >
      <motion.div
        className="flex flex-col items-center gap-2"
        animate={{ y: [0, 8, 0] }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#c9a96e]/50">
          Scroll
        </span>
        <ChevronDown className="size-4 text-[#c9a96e]/40" />
      </motion.div>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  Animated Grid Background                                           */
/* ------------------------------------------------------------------ */

function AnimatedGrid() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Radial gradient fade on edges */}
      <div className="absolute inset-0 z-10 bg-gradient-to-b from-[#080c15] via-transparent to-[#080c15]" />
      <div className="absolute inset-0 z-10 bg-gradient-to-r from-[#080c15] via-transparent to-[#080c15]" />

      {/* Grid with perspective */}
      <motion.div
        className="absolute inset-0"
        style={{
          backgroundImage: `
            linear-gradient(rgba(201, 169, 110, 0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(201, 169, 110, 0.03) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
          perspective: "800px",
          transformStyle: "preserve-3d",
        }}
        initial={{ opacity: 0 }}
        animate={{
          opacity: 1,
          rotateX: [0, 2, 0],
        }}
        transition={{
          opacity: { duration: 1.5 },
          rotateX: {
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut",
          },
        }}
      />

      {/* Subtle glowing orbs */}
      <motion.div
        className="absolute left-1/4 top-1/3 size-96 rounded-full opacity-20 blur-[120px]"
        style={{
          background:
            "radial-gradient(circle, #c9a96e 0%, transparent 70%)",
        }}
        animate={{
          x: [0, 30, 0, -30, 0],
          y: [0, -20, 0, 20, 0],
          scale: [1, 1.1, 0.95, 1.05, 1],
        }}
        transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute right-1/3 bottom-1/4 size-80 rounded-full opacity-10 blur-[100px]"
        style={{
          background:
            "radial-gradient(circle, #f1f5f9 0%, transparent 70%)",
        }}
        animate={{
          x: [0, -40, 0, 40, 0],
          y: [0, 30, 0, -30, 0],
          scale: [1, 0.9, 1.1, 0.95, 1],
        }}
        transition={{ duration: 30, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Variants                                                           */
/* ------------------------------------------------------------------ */

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.6,
    },
  },
};

const childVariants = {
  hidden: { opacity: 0, y: 60, rotateX: 15 },
  visible: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: { duration: 0.9, ease: EASE_OUT_CUBIC },
  },
};

/* ------------------------------------------------------------------ */
/*  Corner Accent                                                      */
/* ------------------------------------------------------------------ */

function CornerAccent({
  position,
  delay,
}: {
  position: "top-left" | "top-right" | "bottom-left" | "bottom-right";
  delay: number;
}) {
  const positionClass = {
    "top-left": "left-8 top-8 border-l-2 border-t-2",
    "top-right": "right-8 top-8 border-r-2 border-t-2",
    "bottom-left": "bottom-8 left-8 border-b-2 border-l-2",
    "bottom-right": "bottom-8 right-8 border-b-2 border-r-2",
  }[position];

  return (
    <motion.div
      className={`pointer-events-none absolute size-24 border-[#c9a96e]/10 sm:size-32 ${positionClass}`}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.5, delay }}
    />
  );
}

/* ------------------------------------------------------------------ */
/*  Hero Component                                                     */
/* ------------------------------------------------------------------ */

export function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  /* Mouse parallax ------------------------------------------------- */
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useTransform(mouseY, [-300, 300], [3, -3]);
  const rotateY = useTransform(mouseX, [-300, 300], [-3, 3]);

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = heroRef.current?.getBoundingClientRect();
    if (!rect) return;
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    mouseX.set(e.clientX - centerX);
    mouseY.set(e.clientY - centerY);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      ref={heroRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#080c15]"
    >
      {/* Animated grid background */}
      <AnimatedGrid />

      {/* Floating 3D cards */}
      {floatingCards.map((card) => (
        <FloatingCard key={card.label} {...card} />
      ))}

      {/* Vertical decorative line */}
      <motion.div
        className="pointer-events-none absolute left-1/2 top-0 h-full w-px"
        style={{
          background:
            "linear-gradient(to bottom, transparent, rgba(201,169,110,0.08) 20%, rgba(201,169,110,0.08) 80%, transparent)",
        }}
        initial={{ scaleY: 0, opacity: 0 }}
        animate={{ scaleY: 1, opacity: 1 }}
        transition={{ duration: 1.5, delay: 0.3 }}
      />

      {/* Hero content wrapped in AnimatePresence */}
      <AnimatePresence mode="wait">
        {isMounted && (
          <Container key="hero-content" className="relative z-20">
            <motion.div
              className="mx-auto max-w-4xl text-center"
              style={{
                rotateX,
                rotateY,
                perspective: 1200,
              }}
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              {/* Badge / Pill */}
              <motion.div
                variants={childVariants}
                className="mb-8 flex justify-center"
              >
                <div className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full border border-[#c9a96e]/25 px-5 py-1.5">
                  {/* Animated border glow */}
                  <motion.div
                    className="pointer-events-none absolute inset-0 rounded-full opacity-0 group-hover:opacity-100"
                    style={{
                      background:
                        "linear-gradient(135deg, rgba(201,169,110,0.15), transparent, rgba(201,169,110,0.15))",
                    }}
                    animate={{
                      backgroundPosition: [
                        "0% 50%",
                        "100% 50%",
                        "0% 50%",
                      ],
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                  />
                  <Sparkles className="relative size-3.5 text-[#c9a96e]" />
                  <span className="relative text-[11px] font-medium uppercase tracking-[0.15em] text-[#c9a96e]">
                    Now Open — Reserve Your Experience
                  </span>
                </div>
              </motion.div>

              {/* Main Heading */}
              <motion.h1
                variants={childVariants}
                className="font-display text-6xl font-bold leading-[0.9] tracking-tight sm:text-7xl md:text-8xl lg:text-9xl"
              >
                <span className="bg-gradient-to-r from-[#c9a96e] via-[#e8d5a3] to-[#c9a96e] bg-clip-text text-transparent">
                  LUMIÈRE
                </span>
              </motion.h1>

              {/* Subtitle */}
              <motion.p
                variants={childVariants}
                className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[#94a3b8] sm:text-lg md:text-xl"
              >
                Where every sip, every bite, and every moment is
                crafted to illuminate your senses.
              </motion.p>

              {/* CTA Buttons */}
              <motion.div
                variants={childVariants}
                className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
              >
                <a
                  href="#"
                  className="group inline-flex h-12 items-center gap-2.5 rounded-full bg-[#c9a96e] px-8 text-sm font-medium text-[#080c15] transition-all hover:bg-[#c9a96e]/90 hover:shadow-xl hover:shadow-[#c9a96e]/25"
                >
                  Book a Table
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                </a>
                <a
                  href="#"
                  className="group inline-flex h-12 items-center gap-2 rounded-full border border-[#c9a96e]/30 px-8 text-sm font-medium text-[#f1f5f9] transition-all hover:border-[#c9a96e]/60 hover:bg-[#c9a96e]/10"
                >
                  View Menu
                </a>
              </motion.div>
            </motion.div>
          </Container>
        )}
      </AnimatePresence>

      {/* Scroll indicator */}
      <ScrollIndicator />

      {/* Decorative corner accents */}
      <CornerAccent position="top-left" delay={0.5} />
      <CornerAccent position="top-right" delay={0.7} />
      <CornerAccent position="bottom-left" delay={0.9} />
      <CornerAccent position="bottom-right" delay={1.1} />
    </section>
  );
}
