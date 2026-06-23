"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import {
  motion,
  useScroll,
  useMotionValueEvent,
  AnimatePresence,
} from "framer-motion";

/* ── Config ──────────────────────────────────────────────────────────── */

const NAV_ITEMS = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Menu", href: "#menu" },
  { label: "Gallery", href: "#gallery" },
  { label: "Reserve", href: "#reserve" },
  { label: "Contact", href: "#contact" },
] as const;

const EASE_OUT_CUBIC = [0.25, 0.46, 0.45, 0.94] as const;

/* ── Hamburger Icon (3 lines morph into X) ─────────────────────────── */

function HamburgerIcon({ open }: { open: boolean }) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#c9a96e"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="overflow-visible"
    >
      {/* Top line */}
      <motion.line
        x1="3"
        y1="6"
        x2="21"
        y2="6"
        animate={
          open
            ? { rotate: 45, y: 6, x: 0 }
            : { rotate: 0, y: 0, x: 0 }
        }
        transition={{ duration: 0.35, ease: EASE_OUT_CUBIC }}
        style={{ originX: 12, originY: 6 }}
      />
      {/* Middle line */}
      <motion.line
        x1="3"
        y1="12"
        x2="21"
        y2="12"
        animate={
          open
            ? { opacity: 0, scaleX: 0 }
            : { opacity: 1, scaleX: 1 }
        }
        transition={{ duration: 0.25 }}
        style={{ originX: 12 }}
      />
      {/* Bottom line */}
      <motion.line
        x1="3"
        y1="18"
        x2="21"
        y2="18"
        animate={
          open
            ? { rotate: -45, y: -6, x: 0 }
            : { rotate: 0, y: 0, x: 0 }
        }
        transition={{ duration: 0.35, ease: EASE_OUT_CUBIC }}
        style={{ originX: 12, originY: 18 }}
      />
    </svg>
  );
}

/* ── Desktop Nav Link (hover underline animation) ──────────────────── */

function NavLink({
  label,
  href,
  isActive,
  onClick,
}: {
  label: string;
  href: string;
  isActive: boolean;
  onClick: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}) {
  const [isHovered, setIsHovered] = useState(false);
  const showUnderline = isHovered || isActive;

  return (
    <a
      href={href}
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`group relative text-sm font-medium tracking-wide transition-colors duration-300 ${
        isActive
          ? "text-[#c9a96e]"
          : "text-[#f1f5f9]/70 hover:text-[#f1f5f9]"
      }`}
    >
      {label}
      <motion.span
        className="absolute -bottom-1 left-0 h-[2px] w-full origin-left rounded-full bg-[#c9a96e]"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: showUnderline ? 1 : 0 }}
        transition={{ duration: 0.35, ease: EASE_OUT_CUBIC }}
      />
    </a>
  );
}

/* ── Mobile menu animation variants ────────────────────────────────── */

const mobileContainerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.15,
    },
  },
  exit: {
    transition: {
      staggerChildren: 0.04,
      staggerDirection: -1,
    },
  },
};

const mobileItemVariants = {
  hidden: { opacity: 0, x: 80, rotateY: 20 },
  visible: {
    opacity: 1,
    x: 0,
    rotateY: 0,
    transition: { duration: 0.5, ease: EASE_OUT_CUBIC },
  },
  exit: {
    opacity: 0,
    x: 80,
    rotateY: 20,
    transition: { duration: 0.3, ease: EASE_OUT_CUBIC },
  },
};

/* ── Main Navbar Component ──────────────────────────────────────────── */

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const { scrollY, scrollYProgress } = useScroll();
  const mobileMenuRef = useRef<HTMLDivElement>(null);

  /* ── Scroll detection (past 50px triggers glassmorphism) ──────── */
  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 50);
  });

  /* ── Active section via Intersection Observer ──────────────────── */
  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.href.replace("#", ""));
    const observer = new IntersectionObserver(
      (entries) => {
        let bestEntry: IntersectionObserverEntry | null = null;
        for (const entry of entries) {
          if (entry.isIntersecting) {
            if (
              !bestEntry ||
              entry.intersectionRatio > bestEntry.intersectionRatio
            ) {
              bestEntry = entry;
            }
          }
        }
        if (bestEntry) {
          setActiveSection(bestEntry.target.id);
        }
      },
      { threshold: [0.15, 0.3, 0.5], rootMargin: "-96px 0px -40% 0px" },
    );

    const elements: Element[] = [];
    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (el) {
        observer.observe(el);
        elements.push(el);
      }
    }

    return () => {
      for (const el of elements) observer.unobserve(el);
      observer.disconnect();
    };
  }, []);

  /* ── Escape key / body scroll lock ─────────────────────────────── */
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };

    if (mobileOpen) {
      document.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  /* ── Smooth scroll to section ──────────────────────────────────── */
  const scrollToSection = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
      e.preventDefault();
      const el = document.querySelector(href);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      setMobileOpen(false);
    },
    [],
  );

  return (
    <>
      {/* ── Skip to content (accessibility) ─────────────────────────── */}
      <a
        href="#main-content"
        className="fixed left-4 top-2 z-[200] -translate-y-full rounded-b-lg bg-[#c9a96e] px-4 py-2 text-sm font-medium text-[#080c15] shadow-lg shadow-[#c9a96e]/25 transition-transform focus:translate-y-0 focus:outline-none"
      >
        Skip to content
      </a>

      {/* ── Scroll progress bar ─────────────────────────────────────── */}
      <motion.div
        className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-[#c9a96e] to-[#e8d5a3]"
        style={{ scaleX: scrollYProgress }}
      />

      {/* ── Header bar ─────────────────────────────────────────────── */}
      <motion.header
        className="fixed inset-x-0 top-0 z-50"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: EASE_OUT_CUBIC }}
      >
        <div
          className={`mx-auto flex max-w-[1280px] items-center justify-between px-4 transition-all duration-500 ease-in-out sm:px-6 lg:px-8 ${
            scrolled
              ? "h-14 border-b border-[#c9a96e]/10 bg-slate-900/80 backdrop-blur-xl sm:h-16"
              : "h-16 sm:h-20"
          }`}
        >
          {/* Logo */}
          <a
            href="#hero"
            onClick={(e) => scrollToSection(e, "#hero")}
            className="group relative shrink-0"
          >
            <span className="font-display text-xl font-bold tracking-widest text-[#c9a96e] transition-colors sm:text-2xl">
              LUMIÈRE
            </span>
            <motion.span
              className="absolute -bottom-0.5 left-0 h-[1.5px] w-full origin-left rounded-full bg-[#c9a96e]"
              initial={{ scaleX: 0 }}
              whileHover={{ scaleX: 1 }}
              transition={{ duration: 0.35, ease: EASE_OUT_CUBIC }}
            />
          </a>

          {/* ── Desktop nav links ───────────────────────────────────── */}
          <nav className="hidden items-center gap-8 md:flex">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.label}
                label={item.label}
                href={item.href}
                isActive={activeSection === item.href.replace("#", "")}
                onClick={(e) => scrollToSection(e, item.href)}
              />
            ))}
          </nav>

          {/* ── Mobile hamburger button ─────────────────────────────── */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="relative z-50 inline-flex size-10 items-center justify-center rounded-lg transition-colors hover:bg-[#c9a96e]/10 md:hidden"
            aria-label={
              mobileOpen
                ? "Close navigation menu"
                : "Open navigation menu"
            }
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
          >
            <HamburgerIcon open={mobileOpen} />
          </button>
        </div>
      </motion.header>

      {/* ── Mobile full-screen overlay menu ─────────────────────────── */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-menu"
            ref={mobileMenuRef}
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
            className="fixed inset-0 z-40 flex items-center justify-center bg-[#080c15]/98 backdrop-blur-2xl md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: EASE_OUT_CUBIC }}
          >
            {/* Decorative corner accents */}
            <div className="pointer-events-none absolute right-6 top-6 size-16 border-r-2 border-t-2 border-[#c9a96e]/15 sm:size-24" />
            <div className="pointer-events-none absolute bottom-6 left-6 size-16 border-b-2 border-l-2 border-[#c9a96e]/15 sm:size-24" />

            <motion.nav
              className="flex flex-col items-center gap-6 sm:gap-8"
              variants={mobileContainerVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              {NAV_ITEMS.map((item) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => scrollToSection(e, item.href)}
                  variants={mobileItemVariants}
                  className={`font-display text-4xl font-bold tracking-tight transition-colors duration-300 sm:text-5xl md:text-6xl ${
                    activeSection === item.href.replace("#", "")
                      ? "text-[#c9a96e]"
                      : "text-[#f1f5f9]/80 hover:text-[#f1f5f9]"
                  }`}
                >
                  {item.label}
                </motion.a>
              ))}
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
