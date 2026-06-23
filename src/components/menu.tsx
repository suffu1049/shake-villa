"use client";

import { useState, useMemo } from "react";
import {
  motion,
  AnimatePresence,
} from "framer-motion";
import { Container } from "@/components/ui/container";
import { Sparkles, Star, Search, X } from "lucide-react";

/* ── Types ───────────────────────────────────────────────────────────── */

type DietaryTag = "Vegetarian" | "GF" | "Vegan" | "Chef's Pick";

interface MenuItem {
  id: string;
  title: string;
  description: string;
  price: string;
  category: "Breakfast" | "Lunch" | "Dinner" | "Drinks";
  tags: DietaryTag[];
  isChefsPick?: boolean;
}

type Category = MenuItem["category"];

/* ── Easing ──────────────────────────────────────────────────────────── */

const EASE_OUT_CUBIC = [0.25, 0.46, 0.45, 0.94] as const;

/* ── Menu Data ───────────────────────────────────────────────────────── */

const menuItems: MenuItem[] = [
  // ── Breakfast ──
  {
    id: "b1",
    title: "Truffle & Brie Omelette",
    description: "Free-range eggs, black truffle shavings, melted brie, and chive beurre blanc.",
    price: "$24",
    category: "Breakfast",
    tags: ["Vegetarian", "GF"],
  },
  {
    id: "b2",
    title: "Saffron Risotto Pancakes",
    description: "Fluffy saffron-infused pancakes, crème fraîche, smoked salmon roe, and dill.",
    price: "$28",
    category: "Breakfast",
    tags: ["Chef's Pick"],
    isChefsPick: true,
  },
  {
    id: "b3",
    title: "Wild Mushroom Brioche",
    description: "Sautéed wild mushrooms on toasted brioche, poached egg, and hollandaise.",
    price: "$22",
    category: "Breakfast",
    tags: ["Vegetarian"],
  },
  {
    id: "b4",
    title: "Berry & Hibiscus Bowl",
    description: "Acai, mixed berries, hibiscus syrup, granola, coconut flakes, and edible flowers.",
    price: "$18",
    category: "Breakfast",
    tags: ["Vegan", "GF"],
  },
  {
    id: "b5",
    title: "Croissant Royale",
    description: "Buttery laminated croissant, prosciutto, gruyère, and a sunnyside egg.",
    price: "$20",
    category: "Breakfast",
    tags: [],
  },
  // ── Lunch ──
  {
    id: "l1",
    title: "Pan-Seared Sea Bass",
    description: "Mediterranean sea bass, lemon beurre blanc, asparagus, and fingerling potatoes.",
    price: "$34",
    category: "Lunch",
    tags: ["GF"],
  },
  {
    id: "l2",
    title: "Lobster & Mango Salad",
    description: "Fresh lobster tail, mango, avocado, mixed greens, citrus vinaigrette.",
    price: "$32",
    category: "Lunch",
    tags: ["GF", "Chef's Pick"],
    isChefsPick: true,
  },
  {
    id: "l3",
    title: "Porcini Mushroom Risotto",
    description: "Arborio rice, porcini mushrooms, aged parmesan, white truffle oil.",
    price: "$26",
    category: "Lunch",
    tags: ["Vegetarian", "GF"],
  },
  {
    id: "l4",
    title: "Duck Confit Sandwich",
    description: "Shredded duck confit, caramelized onions, arugula, and dijon on ciabatta.",
    price: "$24",
    category: "Lunch",
    tags: [],
  },
  {
    id: "l5",
    title: "Heirloom Tomato Tart",
    description: "Puff pastry, goat cheese, heirloom tomatoes, basil, and balsamic glaze.",
    price: "$22",
    category: "Lunch",
    tags: ["Vegetarian"],
  },
  // ── Dinner ──
  {
    id: "d1",
    title: "Wagyu Filet Mignon",
    description: "8oz A5 Wagyu, truffle mashed potatoes, roasted asparagus, demi-glace.",
    price: "$68",
    category: "Dinner",
    tags: ["GF", "Chef's Pick"],
    isChefsPick: true,
  },
  {
    id: "d2",
    title: "Confit Salmon en Croûte",
    description: "Herb-crusted salmon, spinach, ricotta, and saffron cream sauce.",
    price: "$42",
    category: "Dinner",
    tags: [],
  },
  {
    id: "d3",
    title: "Roasted Rack of Lamb",
    description: "New Zealand lamb, rosemary jus, ratatouille, and gratin dauphinois.",
    price: "$54",
    category: "Dinner",
    tags: ["GF"],
  },
  {
    id: "d4",
    title: "Truffle Mushroom Tagliatelle",
    description: "House-made tagliatelle, wild mushrooms, black truffle, parmesan cream.",
    price: "$32",
    category: "Dinner",
    tags: ["Vegetarian", "Chef's Pick"],
    isChefsPick: true,
  },
  {
    id: "d5",
    title: "Chilean Sea Bass",
    description: "Miso-glazed sea bass, bok choy, ginger-soy broth, forbidden rice.",
    price: "$48",
    category: "Dinner",
    tags: ["GF"],
  },
  // ── Drinks ──
  {
    id: "dr1",
    title: "Lavender Honey Latte",
    description: "Espresso, steamed milk, lavender honey syrup, and a touch of vanilla.",
    price: "$8",
    category: "Drinks",
    tags: ["Vegetarian"],
  },
  {
    id: "dr2",
    title: "Champagne Cocktail",
    description: "Moët & Chandon, cognac-soaked sugar cube, and a lemon twist.",
    price: "$22",
    category: "Drinks",
    tags: ["Chef's Pick"],
    isChefsPick: true,
  },
  {
    id: "dr3",
    title: "Matcha & Coconut Elixir",
    description: "Ceremonial matcha, coconut milk, honey, and a hint of ginger.",
    price: "$9",
    category: "Drinks",
    tags: ["Vegan", "GF"],
  },
  {
    id: "dr4",
    title: "Espresso Martini",
    description: "Vodka, Kahlúa, fresh espresso, and vanilla simple syrup.",
    price: "$18",
    category: "Drinks",
    tags: [],
  },
  {
    id: "dr5",
    title: "Smoked Old Fashioned",
    description: "Bourbon, smoked cherry wood, demerara, and orange bitters.",
    price: "$20",
    category: "Drinks",
    tags: ["GF"],
  },
];

const CATEGORIES: Category[] = ["Breakfast", "Lunch", "Dinner", "Drinks"];

/* ── Menu Item Card ──────────────────────────────────────────────────── */

function MenuCard({ item, index, totalItems }: { item: MenuItem; index: number; totalItems: number }) {
  const exitDelay = (totalItems - 1 - index) * 0.04;
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 30, rotateX: 10 }}
      animate={{
        opacity: 1,
        y: 0,
        rotateX: 0,
        transition: { duration: 0.45, delay: index * 0.05, ease: EASE_OUT_CUBIC },
      }}
      exit={{
        opacity: 0,
        y: -20,
        rotateX: -5,
        scale: 0.95,
        transition: { duration: 0.3, delay: exitDelay, ease: EASE_OUT_CUBIC },
      }}
      className="group relative"
      style={{ transformStyle: "preserve-3d", perspective: 1000 }}
    >
      <motion.div
        className="relative overflow-hidden rounded-2xl border border-[#c9a96e]/10 bg-white/5 p-6 backdrop-blur-sm transition-colors sm:p-8"
        whileHover={{
          y: -10,
          rotateX: 5,
          z: 20,
          boxShadow:
            "0 20px 40px rgba(0,0,0,0.3), 0 0 30px rgba(201,169,110,0.08)",
        }}
        transition={{ duration: 0.4, ease: EASE_OUT_CUBIC }}
        style={{ transformStyle: "preserve-3d", transformPerspective: 1000 }}
      >
        {/* Top border that draws on hover */}
        <motion.div
          className="absolute inset-x-0 top-0 h-[2px] origin-left rounded-full bg-gradient-to-r from-[#c9a96e] to-[#e8d5a3]"
          initial={{ scaleX: 0 }}
          whileHover={{ scaleX: 1 }}
          transition={{ duration: 0.5, ease: EASE_OUT_CUBIC }}
        />

        {/* Chef's Pick glow */}
        {item.isChefsPick && (
          <div className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100">
            <div className="absolute inset-0 rounded-2xl bg-[#c9a96e]/5 blur-xl" />
          </div>
        )}

        {/* Title + Price row */}
        <div className="relative mb-2 flex items-start justify-between gap-4">
          <div className="flex items-center gap-2">
            <h3 className="font-display text-lg font-semibold text-[#f1f5f9] sm:text-xl">
              {item.title}
            </h3>
            {item.isChefsPick && (
              <Star className="size-4 shrink-0 fill-[#c9a96e] text-[#c9a96e]" />
            )}
          </div>
          <span className="shrink-0 font-display text-lg font-bold text-[#c9a96e] sm:text-xl">
            {item.price}
          </span>
        </div>

        {/* Description */}
        <p className="mb-4 text-sm leading-relaxed text-[#94a3b8]">
          {item.description}
        </p>

        {/* Dietary tags */}
        {item.tags.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {item.tags.map((tag) => (
              <span
                key={tag}
                className={`inline-flex items-center gap-1 rounded-full border px-3 py-0.5 text-[10px] font-medium uppercase tracking-wider ${
                  tag === "Chef's Pick"
                    ? "border-[#c9a96e]/40 bg-[#c9a96e]/10 text-[#c9a96e]"
                    : "border-[#c9a96e]/20 text-[#94a3b8]"
                }`}
              >
                {tag === "Chef's Pick" && <Star className="size-2.5" />}
                {tag}
              </span>
            ))}
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}

/* ── Tab Button ──────────────────────────────────────────────────────── */

function TabButton({
  label,
  isActive,
  onClick,
}: {
  label: string;
  isActive: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`relative cursor-pointer rounded-full px-5 py-2 text-sm font-medium tracking-wide transition-all duration-300 ${
        isActive
          ? "bg-[#c9a96e] text-[#080c15] shadow-lg shadow-[#c9a96e]/20"
          : "border border-[#c9a96e]/20 bg-white/5 text-[#94a3b8] backdrop-blur-sm hover:border-[#c9a96e]/40 hover:text-[#f1f5f9]"
      }`}
    >
      {label}
    </button>
  );
}

/* ── Search Bar ──────────────────────────────────────────────────────── */

function SearchBar({
  value,
  onChange,
}: {
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="relative mx-auto w-full max-w-md">
      <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-[#94a3b8]" />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search menu items..."
        aria-label="Search menu items"
        className="w-full rounded-full border border-[#c9a96e]/20 bg-white/5 py-3 pl-11 pr-10 text-sm text-[#f1f5f9] placeholder-[#94a3b8]/60 backdrop-blur-sm transition-all focus:border-[#c9a96e]/50 focus:outline-none focus:ring-1 focus:ring-[#c9a96e]/30"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange("")}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-[#94a3b8] transition-colors hover:text-[#f1f5f9]"
          aria-label="Clear search"
        >
          <X className="size-4" />
        </button>
      )}
    </div>
  );
}

/* ── Empty State ──────────────────────────────────────────────────────── */

function EmptyState({ query }: { query: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="col-span-full flex flex-col items-center gap-4 py-20 text-center"
    >
      <div className="flex size-16 items-center justify-center rounded-full border border-[#c9a96e]/20 bg-[#c9a96e]/5">
        <Search className="size-6 text-[#94a3b8]" />
      </div>
      <p className="font-display text-xl font-semibold text-[#f1f5f9]">
        No results found
      </p>
      <p className="max-w-sm text-sm text-[#94a3b8]">
        No menu items match{" "}
        <span className="text-[#c9a96e]">&ldquo;{query}&rdquo;</span>.
        Try a different search term.
      </p>
    </motion.div>
  );
}

/* ── Menu Section (Main Export) ──────────────────────────────────────── */

export function Menu() {
  const [activeCategory, setActiveCategory] = useState<Category>("Breakfast");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredItems = useMemo(() => {
    const byCategory = menuItems.filter(
      (item) => item.category === activeCategory,
    );
    if (!searchQuery.trim()) return byCategory;

    const query = searchQuery.toLowerCase();
    return byCategory.filter(
      (item) =>
        item.title.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        item.tags.some((tag) => tag.toLowerCase().includes(query)),
    );
  }, [activeCategory, searchQuery]);

  return (
    <section
      id="menu"
      className="relative overflow-hidden bg-[#080c15] py-24 md:py-32"
    >
      {/* Subtle background textures */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(201,169,110,0.02)_0%,transparent_50%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(255,255,255,0.01)_0%,transparent_50%)]" />

      <Container>
        {/* ── Section Header ─────────────────────────────────────── */}
        <div className="mb-12 text-center sm:mb-16">
          <motion.span
            className="mb-4 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.25em] text-[#c9a96e]"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: EASE_OUT_CUBIC }}
          >
            <Sparkles className="size-3.5" />
            Culinary Delights
          </motion.span>

          <motion.h2
            className="font-display text-3xl font-bold tracking-tight text-[#f1f5f9] sm:text-4xl md:text-5xl"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.1, ease: EASE_OUT_CUBIC }}
          >
            Our Menu
          </motion.h2>

          <motion.p
            className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#94a3b8] sm:text-base"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2, ease: EASE_OUT_CUBIC }}
          >
            A curated selection of dishes crafted with passion, precision, and
            the finest ingredients from around the world.
          </motion.p>
        </div>

        {/* ── Tabs ────────────────────────────────────────────────── */}
        <motion.div
          className="mb-8 flex flex-wrap items-center justify-center gap-3"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.3, ease: EASE_OUT_CUBIC }}
        >
          {CATEGORIES.map((cat) => (
            <TabButton
              key={cat}
              label={cat}
              isActive={activeCategory === cat}
              onClick={() => {
                setActiveCategory(cat);
                setSearchQuery("");
              }}
            />
          ))}
        </motion.div>

        {/* ── Search ──────────────────────────────────────────────── */}
        <motion.div
          className="mb-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.35, ease: EASE_OUT_CUBIC }}
        >
          <SearchBar value={searchQuery} onChange={setSearchQuery} />
        </motion.div>

        {/* ── Item count ──────────────────────────────────────────── */}
        <motion.p
          className="mb-8 text-center text-xs font-medium uppercase tracking-[0.15em] text-[#94a3b8]/60"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          {filteredItems.length}{" "}
          {filteredItems.length === 1 ? "item" : "items"}
          {searchQuery && ` matching "${searchQuery}"`}
        </motion.p>

        {/* ── Menu Grid with AnimatePresence ──────────────────────── */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filteredItems.length > 0 ? (
              filteredItems.map((item, i) => (
                <MenuCard
                  key={item.id}
                  item={item}
                  index={i}
                  totalItems={filteredItems.length}
                />
              ))
            ) : (
              <EmptyState key="empty" query={searchQuery} />
            )}
          </AnimatePresence>
        </div>
      </Container>
    </section>
  );
}
