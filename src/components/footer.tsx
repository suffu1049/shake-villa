"use client";

import { motion } from "framer-motion";
import {
  MapPin,
  Clock,
  Phone,
  Mail,
  ArrowUpRight,
  Globe,
} from "lucide-react";

/* ── Easing ──────────────────────────────────────────────────────────── */

const EASE_OUT_CUBIC = [0.25, 0.46, 0.45, 0.94] as const;

/* ── Data ────────────────────────────────────────────────────────────── */

const quickLinks = [
  { label: "About Us", href: "#about" },
  { label: "Our Menu", href: "#menu" },
  { label: "Gallery", href: "#gallery" },
  { label: "Reservations", href: "#reserve" },
  { label: "Contact", href: "#contact" },
];

const services = [
  { label: "Private Dining", href: "#" },
  { label: "Catering", href: "#" },
  { label: "Gift Cards", href: "#" },
  { label: "Events", href: "#" },
  { label: "Online Order", href: "#" },
];

const legalLinks = [
  { label: "Privacy Policy", href: "#" },
  { label: "Terms of Service", href: "#" },
  { label: "Accessibility", href: "#" },
  { label: "Cookie Policy", href: "#" },
];

const socialLinks = [
  { icon: "instagram", label: "Instagram", href: "#" },
  { icon: "facebook", label: "Facebook", href: "#" },
  { icon: "twitter", label: "Twitter", href: "#" },
  { icon: "yelp", label: "Yelp", href: "#" },
];

/* ── Social Icon ──────────────────────────────────────────────────────── */

function SocialIcon({
  icon,
  label,
  href,
  index,
}: {
  icon: string;
  label: string;
  href: string;
  index: number;
}) {
  const SvgIcon = socialSvgIcons[icon] || Globe;
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="flex size-10 items-center justify-center rounded-xl border border-[#c9a96e]/20 bg-white/5 text-[#94a3b8] backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#c9a96e]/60 hover:bg-[#c9a96e] hover:text-[#080c15] hover:shadow-lg hover:shadow-[#c9a96e]/20"
      style={{ transformStyle: "preserve-3d", translateZ: 0 }}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.1, ease: EASE_OUT_CUBIC }}
    >
      <SvgIcon className="size-4" />
    </motion.a>
  );
}

/* ── Social Media SVG Icons ────────────────────────────────────────── */

const socialSvgIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  instagram: ({ className }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  ),
  facebook: ({ className }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  ),
  twitter: ({ className }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.1-2.5 1.5-5 4-5 1.3 0 2.4.6 3.2 1.5.8-.2 1.6-.5 2.3-.9-.3.8-.8 1.5-1.5 2 .7-.1 1.4-.3 2-.5-.5.7-1.1 1.3-1.8 1.8z" />
    </svg>
  ),
  yelp: ({ className }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2L2 7l10 5 10-5-10-5z" />
      <path d="M2 17l10 5 10-5" />
      <path d="M2 12l10 5 10-5" />
    </svg>
  ),
};

/* ── Footer Link Column ──────────────────────────────────────────────── */

function LinkColumn({
  title,
  links,
  index,
}: {
  title: string;
  links: { label: string; href: string }[];
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: EASE_OUT_CUBIC }}
    >
      <h4 className="mb-4 text-xs font-medium uppercase tracking-[0.15em] text-[#c9a96e]/80">
        {title}
      </h4>
      <ul className="flex flex-col gap-2.5">
        {links.map((link) => (
          <li key={link.label}>
            <a
              href={link.href}
              className="group inline-flex items-center gap-1 text-sm text-[#94a3b8] transition-colors hover:text-[#c9a96e]"
            >
              {link.label}
              <ArrowUpRight className="size-3 opacity-0 transition-all group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

/* ── Footer Component ────────────────────────────────────────────────── */

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer id="contact" className="relative bg-[#080c15]">
      {/* Top gradient line */}
      <div className="h-px bg-gradient-to-r from-transparent via-[#c9a96e]/30 to-transparent" />

      <div className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        {/* ── 4-column grid ──────────────────────────────────────── */}
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-9 lg:gap-12">
          {/* Brand column (2fr) */}
          <motion.div
            className="sm:col-span-2 lg:col-span-3"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: EASE_OUT_CUBIC }}
          >
            <a href="#hero">
              <span className="font-display text-2xl font-bold tracking-widest text-[#c9a96e]">
                LUMIÈRE
              </span>
            </a>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-[#94a3b8]">
              Where every sip, every bite, and every moment is crafted to
              illuminate your senses. Experience the art of fine dining at
              LUMIÈRE.
            </p>

            {/* Social icons */}
            <div className="mt-6 flex items-center gap-3">
              {socialLinks.map((social, i) => (
                <SocialIcon key={social.label} {...social} index={i} />
              ))}
            </div>

            {/* Contact info */}
            <div className="mt-6 flex flex-col gap-2 text-sm text-[#94a3b8]">
              <div className="flex items-center gap-2.5">
                <MapPin className="size-3.5 text-[#c9a96e]/60" />
                <span>123 Elegance Avenue, New York</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="size-3.5 text-[#c9a96e]/60" />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="size-3.5 text-[#c9a96e]/60" />
                <span>hello@lumiere.com</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock className="size-3.5 text-[#c9a96e]/60" />
                <span>Mon–Fri 7am–11pm · Sat–Sun 8am–12am</span>
              </div>
            </div>
          </motion.div>

          {/* Link columns */}
          <LinkColumn title="Quick Links" links={quickLinks} index={1} />
          <LinkColumn title="Services" links={services} index={2} />
          <LinkColumn title="Legal" links={legalLinks} index={3} />
        </div>

        {/* ── Divider ────────────────────────────────────────────── */}
        <motion.div
          className="my-10 h-px bg-gradient-to-r from-transparent via-[#c9a96e]/15 to-transparent"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: EASE_OUT_CUBIC }}
          style={{ originX: 0 }}
        />

        {/* ── Bottom bar ─────────────────────────────────────────── */}
        <div className="flex flex-col items-center justify-between gap-4 text-xs text-[#94a3b8]/60 sm:flex-row">
          <p>
            &copy; {year} LUMIÈRE. All rights reserved.
          </p>
          <p className="text-center sm:text-right">
            Crafted with passion in New York City.
          </p>
        </div>
      </div>
    </footer>
  );
}
