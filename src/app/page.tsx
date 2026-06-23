import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { About } from "@/components/about";
import { Menu } from "@/components/menu";
import { Reservation } from "@/components/reservation";
import { MapSection } from "@/components/map-section";
import { Footer } from "@/components/footer";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

export default function Home() {
  return (
    <>
      <Navbar />

      <main id="main-content">
        {/* ── Hero ─────────────────────────────────────────────────────── */}
        <section id="hero">
        <Hero />
      </section>

      {/* ── About ────────────────────────────────────────────────────── */}
      <About />

      {/* ── Menu ─────────────────────────────────────────────────────── */}
      <Menu />

      {/* ── Gallery ──────────────────────────────────────────────────── */}
      <Section id="gallery" variant="dark">
        <Container>
          <div className="mx-auto max-w-2xl text-center">
            <span className="mb-4 inline-block text-xs font-medium uppercase tracking-[0.25em] text-[#c9a96e]">
              Gallery
            </span>
            <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
              Captured in Light
            </h2>
            <p className="mt-4 text-[#94a3b8]">
              A visual journey through the elegance and artistry that defines
              the LUMIÈRE experience.
            </p>
          </div>

          {/* Placeholder gallery grid */}
          <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div
                key={i}
                className="aspect-square rounded-xl border border-[#c9a96e]/10 bg-gradient-to-br from-[#0f172a] to-[#1e293b] transition-all hover:border-[#c9a96e]/30"
              >
                <div className="flex h-full items-center justify-center">
                  <span className="font-display text-6xl font-bold text-[#c9a96e]/20">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* ── Reserve ──────────────────────────────────────────────────── */}
      <Reservation />

      {/* ── Map Section ─────────────────────────────────────────────── */}
      <MapSection />

      {/* ── Footer ────────────────────────────────────────────────────── */}
      <Footer />
      </main>
    </>
  );
}
