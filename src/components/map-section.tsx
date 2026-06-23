"use client";

import { motion } from "framer-motion";
import { MapPin, Clock, Phone } from "lucide-react";

/* ── Easing ──────────────────────────────────────────────────────────── */

const EASE_OUT_CUBIC = [0.25, 0.46, 0.45, 0.94] as const;

/* ── Map Embed Placeholder ───────────────────────────────────────────── */

const MAP_EMBED_SRC =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3023.0!2d-74.0!3d40.0!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDDCsDAwJzAwLjAiTiA3NMKwMDAnMDAuMCJX!5e0!3m2!1sen!2sus!4v1";

/* ── MapSection Component ────────────────────────────────────────────── */

export function MapSection() {
  return (
    <section className="relative h-[500px] w-full overflow-hidden">
      {/* Google Maps iframe with dark theme CSS filter */}
      <div className="absolute inset-0">
        <iframe
          src={MAP_EMBED_SRC}
          width="100%"
          height="100%"
          style={{ border: 0, filter: "grayscale(1) invert(0.9) contrast(1.2)" }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="LUMIÈRE Café Location"
          className="pointer-events-none"
        />
      </div>

      {/* Gradient overlay for readability */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#080c15]/80 via-[#080c15]/40 to-transparent" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080c15]/60 via-transparent to-transparent" />

      {/* Glassmorphic overlay card */}
      <motion.div
        className="absolute bottom-6 left-4 sm:bottom-10 sm:left-10 lg:bottom-14 lg:left-14 z-10 max-w-sm rounded-2xl border border-[#c9a96e]/20 bg-[#080c15]/70 p-6 backdrop-blur-2xl shadow-2xl shadow-black/40 sm:p-8"
        style={{
          transformStyle: "preserve-3d",
          translateZ: 20,
          perspective: 1000,
        }}
        initial={{ opacity: 0, y: 30, rotateX: 5 }}
        whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: EASE_OUT_CUBIC }}
      >
        {/* Gold accent line */}
        <div className="mb-4 h-[2px] w-10 rounded-full bg-[#c9a96e]" />

        <h3 className="font-display text-lg font-bold text-[#f1f5f9] sm:text-xl">
          Find Us
        </h3>

        <p className="mt-1 text-sm text-[#94a3b8]">
          123 Elegance Avenue, New York, NY 10001
        </p>

        <div className="mt-4 flex flex-col gap-2 text-sm text-[#94a3b8]">
          <div className="flex items-center gap-2.5">
            <MapPin className="size-3.5 text-[#c9a96e]" />
            <span>Corner of 5th &amp; 42nd</span>
          </div>
          <div className="flex items-center gap-2.5">
            <Clock className="size-3.5 text-[#c9a96e]" />
            <span>Mon–Fri 7am–11pm · Sat–Sun 8am–12am</span>
          </div>
          <div className="flex items-center gap-2.5">
            <Phone className="size-3.5 text-[#c9a96e]" />
            <span>+1 (555) 123-4567</span>
          </div>
        </div>

        {/* Decorative gold corner */}
        <div className="pointer-events-none absolute -right-2 -top-2 size-12 border-r-2 border-t-2 border-[#c9a96e]/20" />
      </motion.div>
    </section>
  );
}
