import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHeader } from "@/components/site-layout";
import aboutImg from "@/assets/about-abstract.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Modular MBBS" },
      { name: "description", content: "Modular MBBS helps MBBS students study smarter with structured modules, practice questions, and clinical content across all five years." },
      { property: "og:title", content: "About Modular MBBS" },
      { property: "og:description", content: "Built for MBBS students — structured modules, practice questions, and clinical content." },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: About,
});

function About() {
  return (
    <PageShell>
      <PageHeader eyebrow="About" title="Built by, and for, medical students." />
      <section className="mx-auto max-w-6xl px-5 sm:px-8 py-16 sm:py-20 grid lg:grid-cols-[1.1fr_1fr] gap-12 items-center">
        <div>
          <h2 className="font-display text-3xl sm:text-4xl text-primary leading-tight">
            MBBS is demanding. Your study tool shouldn't be.
          </h2>
          <div className="mt-6 space-y-4 text-muted-foreground leading-relaxed">
            <p>
              Modular MBBS was created to solve a simple problem: MBBS students juggle
              scattered notes, unstructured video playlists, and dozens of PDFs across
              five years of coursework. The result is wasted time and inconsistent revision.
            </p>
            <p>
              We built one calm, focused place to study — with content organized by year
              and curriculum block, quizzes tied to what you're actually learning, and
              clinical/OSPE material to prepare you for the wards.
            </p>
            <p>
              Whether you're a Year 1 student building foundations or a final-year
              preparing for professional exams, Modular MBBS meets you where you are.
            </p>
          </div>
        </div>
        <div className="relative">
          <div className="absolute -inset-4 bg-primary-gradient opacity-25 blur-3xl rounded-full animate-pulse" />
          <img
            src={aboutImg}
            alt="Neon abstract illustration of a glowing brain with medical icons"
            loading="lazy"
            width={1200}
            height={1400}
            className="relative rounded-3xl shadow-elegant object-cover aspect-[4/5] w-full"
          />
        </div>
      </section>
    </PageShell>
  );
}
