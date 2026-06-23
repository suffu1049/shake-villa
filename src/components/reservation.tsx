"use client";

import { useState, useRef, type FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  CalendarDays,
  Users,
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Star,
} from "lucide-react";
import { Container } from "@/components/ui/container";

/* ── Easing ──────────────────────────────────────────────────────────── */

const EASE_OUT_CUBIC = [0.25, 0.46, 0.45, 0.94] as const;

/* ── Info Data ───────────────────────────────────────────────────────── */

const infoItems = [
  {
    icon: MapPin,
    label: "Address",
    lines: ["123 Elegance Avenue", "New York, NY 10001"],
  },
  {
    icon: Phone,
    label: "Phone",
    lines: ["+1 (555) 123-4567"],
  },
  {
    icon: Mail,
    label: "Email",
    lines: ["reservations@lumiere.com"],
  },
  {
    icon: Clock,
    label: "Hours",
    lines: [
      "Mon–Fri: 7:00 AM – 11:00 PM",
      "Sat–Sun: 8:00 AM – 12:00 AM",
    ],
  },
];

/* ── Time Slots ──────────────────────────────────────────────────────── */

const timeSlots = Array.from({ length: 15 }, (_, i) => {
  const hour = 7 + i;
  const label = hour <= 11 ? `${hour}:00 AM` : hour === 12 ? "12:00 PM" : `${hour - 12}:00 PM`;
  return { value: `${hour.toString().padStart(2, "0")}:00`, label };
});

/* ── Form State Types ────────────────────────────────────────────────── */

interface FormData {
  name: string;
  email: string;
  phone: string;
  guests: string;
  date: string;
  time: string;
  requests: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  guests?: string;
  date?: string;
  time?: string;
}

type SubmitStatus = "idle" | "loading" | "success" | "error";

/* ── Info Card ───────────────────────────────────────────────────────── */

function InfoCard({
  icon: Icon,
  label,
  lines,
  index,
}: {
  icon: typeof MapPin;
  label: string;
  lines: string[];
  index: number;
}) {
  return (
    <motion.div
      className="group flex items-start gap-4"
      initial={{ opacity: 0, x: -30, rotateY: 10 }}
      whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: EASE_OUT_CUBIC }}
    >
      <div className="flex size-12 shrink-0 items-center justify-center rounded-xl border border-[#c9a96e]/20 bg-white/5 text-[#c9a96e] shadow-sm backdrop-blur-sm transition-all duration-300 group-hover:border-[#c9a96e]/40 group-hover:bg-[#c9a96e]/10 group-hover:shadow-md group-hover:shadow-[#c9a96e]/10">
        <Icon className="size-5" />
      </div>
      <div>
        <h3 className="mb-1 text-xs font-medium uppercase tracking-[0.15em] text-[#c9a96e]/60">
          {label}
        </h3>
        {lines.map((line, i) => (
          <p key={i} className="text-sm leading-relaxed text-[#94a3b8]">
            {line}
          </p>
        ))}
      </div>
    </motion.div>
  );
}

/* ── Form Field Wrapper ──────────────────────────────────────────────── */

function Field({
  label,
  htmlFor,
  error,
  children,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={htmlFor}
        className="text-[10px] font-medium uppercase tracking-[0.15em] text-[#c9a96e]/60"
      >
        {label}
        <span className="ml-1 text-[#c9a96e]">*</span>
      </label>
      {children}
      <AnimatePresence mode="wait">
        {error && (
          <motion.p
            key={error}
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="text-[11px] text-red-400/90"
            role="alert"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ── Input Components ────────────────────────────────────────────────── */

const inputBase =
  "w-full rounded-xl border bg-[#0f172a]/80 px-4 py-2.5 text-sm text-[#f1f5f9] placeholder-[#94a3b8]/50 transition-all duration-300 outline-none";

const inputFocus =
  "focus:border-[#c9a96e]/60 focus:ring-2 focus:ring-[#c9a96e]/20 focus:shadow-[0_0_20px_rgba(201,169,110,0.08)]";

const inputError =
  "border-red-400/40 focus:border-red-400/60 focus:ring-red-400/20";

function TextInput({
  id,
  type = "text",
  value,
  onChange,
  placeholder,
  error,
  autoComplete,
  min,
}: {
  id: string;
  type?: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  error?: string;
  autoComplete?: string;
  min?: string;
}) {
  return (
    <input
      id={id}
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      autoComplete={autoComplete}
      min={min}
      required
      aria-invalid={!!error}
      aria-describedby={error ? `${id}-error` : undefined}
      className={`${inputBase} ${inputFocus} ${error ? inputError : "border-[#c9a96e]/15 hover:border-[#c9a96e]/30"}`}
    />
  );
}

function SelectInput({
  id,
  value,
  onChange,
  options,
  placeholder,
  error,
}: {
  id: string;
  value: string;
  onChange: (v: string) => void;
  options: { value: string; label: string }[];
  placeholder?: string;
  error?: string;
}) {
  return (
    <select
      id={id}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      required
      aria-invalid={!!error}
      className={`${inputBase} ${inputFocus} ${error ? inputError : "border-[#c9a96e]/15 hover:border-[#c9a96e]/30"} appearance-none bg-[url('data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2212%22%20height%3D%2212%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%2394a3b8%22%20stroke-width%3D%222%22%3E%3Cpath%20d%3D%22m6%209%206%206%206-6%22%2F%3E%3C%2Fsvg%3E')] bg-[length:14px] bg-[right_14px_center] bg-no-repeat`}
    >
      <option value="" disabled className="bg-[#0f172a]">
        {placeholder || "Select..."}
      </option>
      {options.map((opt) => (
        <option key={opt.value} value={opt.value} className="bg-[#0f172a]">
          {opt.label}
        </option>
      ))}
    </select>
  );
}

/* ── Reservation Component ──────────────────────────────────────────── */

export function Reservation() {
  const formRef = useRef<HTMLFormElement>(null);
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    guests: "",
    date: "",
    time: "",
    requests: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [statusMessage, setStatusMessage] = useState("");

  const today = new Date().toISOString().split("T")[0];

  /* ── Validation ───────────────────────────────────────────────── */
  const validate = (): boolean => {
    const errs: FormErrors = {};
    const { name, email, phone, guests, date, time } = formData;

    if (!name.trim()) errs.name = "Name is required";
    else if (name.trim().length < 2) errs.name = "Name must be at least 2 characters";

    if (!email.trim()) errs.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errs.email = "Please enter a valid email";

    if (!phone.trim()) errs.phone = "Phone is required";
    else {
      const digits = phone.replace(/[\s\-\(\)]/g, "");
      if (digits.length < 7) errs.phone = "Please enter a valid phone number";
    }

    if (!guests) errs.guests = "Please select number of guests";
    if (!date) errs.date = "Please select a date";
    else if (date < today) errs.date = "Date must be today or later";
    if (!time) errs.time = "Please select a time";

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  /* ── Update field ─────────────────────────────────────────────── */
  const updateField = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  /* ── Submit ───────────────────────────────────────────────────── */
  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus("loading");
    setStatusMessage("");

    try {
      const res = await fetch("/api/reserve", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok) {
        setStatus("success");
        setStatusMessage(data.message);
        setFormData({
          name: "",
          email: "",
          phone: "",
          guests: "",
          date: "",
          time: "",
          requests: "",
        });
      } else {
        setStatus("error");
        setStatusMessage(data.error || "Something went wrong.");
      }
    } catch {
      setStatus("error");
      setStatusMessage("Network error. Please check your connection and try again.");
    }
  };

  /* ── Reset status (after success/error) ───────────────────────── */
  const resetStatus = () => {
    setStatus("idle");
    setStatusMessage("");
  };

  return (
    <section
      id="reserve"
      className="relative overflow-hidden bg-[#080c15] py-24 md:py-32"
    >
      {/* Background decorations */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center_left,rgba(201,169,110,0.04)_0%,transparent_60%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(255,255,255,0.015)_0%,transparent_50%)]" />

      <Container>
        {/* ── Section Header ─────────────────────────────────────── */}
        <div className="mb-14 text-center sm:mb-16">
          <motion.span
            className="mb-4 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.25em] text-[#c9a96e]"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: EASE_OUT_CUBIC }}
          >
            <CalendarDays className="size-3.5" />
            Reservations
          </motion.span>

          <motion.h2
            className="font-display text-3xl font-bold tracking-tight text-[#f1f5f9] sm:text-4xl md:text-5xl"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.1, ease: EASE_OUT_CUBIC }}
          >
            Reserve Your Experience
          </motion.h2>

          <motion.p
            className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#94a3b8] sm:text-base"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2, ease: EASE_OUT_CUBIC }}
          >
            Join us for an unforgettable evening. Reserve your table and let us
            illuminate your senses.
          </motion.p>
        </div>

        {/* ── Two-Column Layout ──────────────────────────────────── */}
        <div className="grid gap-10 lg:grid-cols-5 lg:gap-14">
          {/* ── Info Column ─────────────────────────────────────── */}
          <div className="flex flex-col gap-6 lg:col-span-2">
            <motion.div
              className="flex flex-col gap-6 rounded-2xl border border-[#c9a96e]/10 bg-[#0f172a]/40 p-6 backdrop-blur-sm sm:p-8"
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: EASE_OUT_CUBIC }}
            >
              <div className="mb-2 flex items-center gap-3">
                <Star className="size-4 fill-[#c9a96e] text-[#c9a96e]" />
                <span className="text-xs font-medium uppercase tracking-[0.15em] text-[#c9a96e]/80">
                  Visit Us
                </span>
              </div>

              {infoItems.map((item, i) => (
                <InfoCard key={item.label} {...item} index={i} />
              ))}
            </motion.div>
          </div>

          {/* ── Form Column ──────────────────────────────────────── */}
          <motion.div
            className="relative lg:col-span-3"
            style={{ perspective: 1000 }}
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: EASE_OUT_CUBIC }}
          >
            {/* Decorative radial glow behind form */}
            <div className="pointer-events-none absolute -inset-10 rounded-3xl bg-[radial-gradient(ellipse_at_center,rgba(201,169,110,0.06)_0%,transparent_70%)]" />

            <motion.div
              className="relative overflow-hidden rounded-2xl border border-[#c9a96e]/15 bg-white/5 p-6 backdrop-blur-3xl sm:p-8 md:p-10"
              whileHover={{ rotateX: 2 }}
              transition={{ duration: 0.5, ease: EASE_OUT_CUBIC }}
              style={{ transformStyle: "preserve-3d", transformPerspective: 1000 }}
            >
              <form ref={formRef} onSubmit={handleSubmit} noValidate>
                {/* Success Message */}
                <AnimatePresence mode="wait">
                  {status === "success" && (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, y: -10, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.97 }}
                      transition={{ duration: 0.4, ease: EASE_OUT_CUBIC }}
                      className="mb-6 flex items-start gap-3 rounded-xl border border-emerald-500/25 bg-emerald-500/10 p-4"
                      role="alert"
                    >
                      <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-emerald-400" />
                      <div className="flex-1">
                        <p className="text-sm font-medium text-emerald-300">
                          Reservation Confirmed
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-emerald-300/80">
                          {statusMessage}
                        </p>
                        <button
                          type="button"
                          onClick={resetStatus}
                          className="mt-2 text-xs font-medium text-emerald-300 underline underline-offset-2 transition-colors hover:text-emerald-200"
                        >
                          Make another reservation
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Error Message */}
                <AnimatePresence mode="wait">
                  {status === "error" && (
                    <motion.div
                      key="error"
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="mb-6 flex items-start gap-3 rounded-xl border border-red-500/25 bg-red-500/10 p-4"
                      role="alert"
                    >
                      <AlertCircle className="mt-0.5 size-5 shrink-0 text-red-400" />
                      <div className="flex-1">
                        <p className="text-sm font-medium text-red-300">
                          Reservation Failed
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-red-300/80">
                          {statusMessage}
                        </p>
                        <button
                          type="button"
                          onClick={resetStatus}
                          className="mt-2 text-xs font-medium text-red-300 underline underline-offset-2 transition-colors hover:text-red-200"
                        >
                          Try again
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* ── Name + Email row ──────────────────────────── */}
                <div className="mb-5 grid gap-5 sm:grid-cols-2">
                  <Field label="Full Name" htmlFor="res-name" error={errors.name}>
                    <TextInput
                      id="res-name"
                      value={formData.name}
                      onChange={(v) => updateField("name", v)}
                      placeholder="Jane Doe"
                      error={errors.name}
                      autoComplete="name"
                    />
                  </Field>
                  <Field label="Email" htmlFor="res-email" error={errors.email}>
                    <TextInput
                      id="res-email"
                      type="email"
                      value={formData.email}
                      onChange={(v) => updateField("email", v)}
                      placeholder="jane@example.com"
                      error={errors.email}
                      autoComplete="email"
                    />
                  </Field>
                </div>

                {/* ── Phone + Guests row ────────────────────────── */}
                <div className="mb-5 grid gap-5 sm:grid-cols-2">
                  <Field label="Phone" htmlFor="res-phone" error={errors.phone}>
                    <TextInput
                      id="res-phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(v) => updateField("phone", v)}
                      placeholder="+1 (555) 000-0000"
                      error={errors.phone}
                      autoComplete="tel"
                    />
                  </Field>
                  <Field label="Guests" htmlFor="res-guests" error={errors.guests}>
                    <SelectInput
                      id="res-guests"
                      value={formData.guests}
                      onChange={(v) => updateField("guests", v)}
                      placeholder="Select guests"
                      options={[
                        { value: "1", label: "1 Guest" },
                        { value: "2", label: "2 Guests" },
                        { value: "3", label: "3 Guests" },
                        { value: "4", label: "4 Guests" },
                        { value: "5", label: "5 Guests" },
                        { value: "6", label: "6 Guests" },
                        { value: "7", label: "7 Guests" },
                        { value: "8", label: "8+ Guests" },
                      ]}
                      error={errors.guests}
                    />
                  </Field>
                </div>

                {/* ── Date + Time row ───────────────────────────── */}
                <div className="mb-5 grid gap-5 sm:grid-cols-2">
                  <Field label="Date" htmlFor="res-date" error={errors.date}>
                    <TextInput
                      id="res-date"
                      type="date"
                      value={formData.date}
                      onChange={(v) => updateField("date", v)}
                      error={errors.date}
                      min={today}
                    />
                  </Field>
                  <Field label="Time" htmlFor="res-time" error={errors.time}>
                    <SelectInput
                      id="res-time"
                      value={formData.time}
                      onChange={(v) => updateField("time", v)}
                      placeholder="Select time"
                      options={timeSlots}
                      error={errors.time}
                    />
                  </Field>
                </div>

                {/* ── Special Requests ──────────────────────────── */}
                <div className="mb-6">
                  <label
                    htmlFor="res-requests"
                    className="mb-1.5 block text-[10px] font-medium uppercase tracking-[0.15em] text-[#c9a96e]/60"
                  >
                    Special Requests
                    <span className="ml-1 text-[#94a3b8]/40">(optional)</span>
                  </label>
                  <textarea
                    id="res-requests"
                    value={formData.requests}
                    onChange={(e) => updateField("requests", e.target.value)}
                    placeholder="Allergies, celebrations, seating preferences..."
                    rows={3}
                    className={`${inputBase} ${inputFocus} resize-none border-[#c9a96e]/15 hover:border-[#c9a96e]/30`}
                  />
                </div>

                {/* ── Submit Button ─────────────────────────────── */}
                <motion.button
                  type="submit"
                  disabled={status === "loading"}
                  className="relative flex w-full items-center justify-center gap-2.5 overflow-hidden rounded-xl bg-gradient-to-r from-[#c9a96e] to-[#d4b87a] px-6 py-3 text-sm font-semibold text-[#080c15] shadow-lg shadow-[#c9a96e]/20 transition-all duration-300 hover:shadow-xl hover:shadow-[#c9a96e]/30 disabled:cursor-not-allowed disabled:opacity-60"
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                >
                  {/* Pulsing glow */}
                  <motion.div
                    className="pointer-events-none absolute inset-0 rounded-xl"
                    animate={
                      status === "idle" || status === "error"
                        ? {
                            boxShadow: [
                              "inset 0 0 0px rgba(201,169,110,0)",
                              "inset 0 0 30px rgba(201,169,110,0.15)",
                              "inset 0 0 0px rgba(201,169,110,0)",
                            ],
                          }
                        : {}
                    }
                    transition={{
                      duration: 2.5,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />

                  {status === "loading" ? (
                    <>
                      <Loader2 className="size-4 animate-spin" />
                      <span>Submitting...</span>
                    </>
                  ) : (
                    <>
                      <Send className="size-4" />
                      <span>Confirm Reservation</span>
                    </>
                  )}
                </motion.button>

                {/* ── Accessibility note ────────────────────────── */}
                <p className="mt-3 text-center text-[10px] text-[#94a3b8]/40">
                  All fields marked with <span className="text-[#c9a96e]">*</span> are required.
                </p>
              </form>
            </motion.div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
