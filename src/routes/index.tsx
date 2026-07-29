import { createFileRoute, Link } from "@tanstack/react-router";
import logo from "@/assets/modular-mbbs-logo.png.asset.json";
import heroImg from "@/assets/hero-abstract.jpg";
import { PageShell } from "@/components/site-layout";
import { BookOpen, Video, Brain, Stethoscope, Trophy, Layers } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Modular MBBS — Medical Exam Prep for MBBS Students" },
      { name: "description", content: "Study smarter for MBBS exams: modular notes, video lectures, quizzes, past papers, flashcards, and clinical/OSPE content — organized by year and block." },
      { property: "og:title", content: "Modular MBBS — Medical Exam Prep" },
      { property: "og:description", content: "Notes, lectures, quizzes, and clinical practice for MBBS students, organized by year and curriculum block." },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Home,
});

function Home() {
  return (
    <PageShell>
      {/* HERO */}
      <section className="bg-hero relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 pt-16 sm:pt-24 pb-20 sm:pb-28 grid lg:grid-cols-[1.1fr_1fr] gap-14 items-center">
          <div className="animate-fade-up">
            <div className="flex items-center gap-3 mb-6">
              <img src={logo.url} alt="" className="h-14 w-14 rounded-xl shadow-soft" />
              <span className="text-xs uppercase tracking-[0.24em] text-accent font-semibold">
                Modular MBBS
              </span>
            </div>
            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl leading-[1.02] text-foreground">
              Medical exam prep,<br />
              <span className="italic text-gradient">built for MBBS.</span>
            </h1>
            <p className="mt-6 max-w-lg text-lg text-muted-foreground">
              Structured notes, video lectures, quizzes, past papers, flashcards,
              and clinical practice — organized by your year and curriculum block.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a
                href="#play-store"
                className="inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-6 py-3.5 text-sm font-medium shadow-elegant hover:opacity-90 transition"
              >
                <PlayIcon /> Download on Google Play
              </a>
              <Link
                to="/features"
                className="inline-flex items-center rounded-full border border-primary/20 bg-background/60 backdrop-blur px-6 py-3.5 text-sm font-medium text-primary hover:bg-background transition"
              >
                View features
              </Link>
            </div>
            <p className="mt-5 text-xs text-muted-foreground">
              Android — iOS coming soon.
            </p>
          </div>
          <div className="relative animate-fade-up">
            <div className="absolute -inset-8 bg-primary-gradient opacity-30 blur-3xl rounded-full animate-pulse" />
            <img
              src={heroImg}
              alt="Abstract neon illustration of DNA, anatomy heart, and quiz cards"
              width={1400}
              height={1400}
              className="relative rounded-3xl shadow-elegant object-cover aspect-square w-full"
            />
          </div>
        </div>
      </section>

      {/* WHAT IS */}
      <section className="mx-auto max-w-5xl px-5 sm:px-8 py-20 sm:py-28">
        <p className="text-xs uppercase tracking-[0.2em] text-accent font-medium mb-4">
          What is Modular MBBS?
        </p>
        <h2 className="font-display text-3xl sm:text-5xl text-foreground max-w-3xl leading-tight">
          A calm, focused study companion for the entire MBBS journey — from
          Year 1 foundations to final-year clinicals.
        </h2>
        <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
          Modular MBBS breaks the curriculum into clear blocks so you always
          know what to study next. Combine high-quality notes, lectures, and
          practice questions in one place, and track your progress as you go.
        </p>
      </section>

      {/* FEATURE GRID */}
      <section className="bg-muted/40 border-y border-border/60">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 py-20 sm:py-24">
          <div className="flex items-end justify-between flex-wrap gap-4 mb-12">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-accent font-medium mb-3">Features</p>
              <h2 className="font-display text-4xl sm:text-5xl text-foreground">Everything you need to prepare.</h2>
            </div>
            <Link to="/features" className="text-sm text-accent hover:underline underline-offset-4">
              Explore all features →
            </Link>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {highlightFeatures.map((f) => (
              <div key={f.title} className="group bg-card rounded-2xl p-6 border border-border/60 hover:shadow-soft hover:border-primary/40 transition-all">
                <div className="h-12 w-12 rounded-2xl bg-primary-gradient text-primary-foreground grid place-items-center mb-5 shadow-soft">
                  <f.icon className="h-5 w-5" />
                </div>
                <h3 className="font-display text-2xl text-foreground">{f.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-5xl px-5 sm:px-8 py-24 text-center">
        <h2 className="font-display text-4xl sm:text-5xl text-foreground max-w-2xl mx-auto leading-tight">
          Ready to study smarter?
        </h2>
        <p className="mt-4 text-lg text-muted-foreground max-w-xl mx-auto">
          Download Modular MBBS and start with your current year and block today.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a href="#play-store" className="inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-6 py-3.5 text-sm font-medium shadow-elegant hover:opacity-90">
            <PlayIcon /> Download on Google Play
          </a>
          <Link to="/contact" className="inline-flex items-center rounded-full border border-primary/20 px-6 py-3.5 text-sm font-medium text-primary hover:bg-muted">
            Contact support
          </Link>
        </div>
      </section>
    </PageShell>
  );
}

const highlightFeatures = [
  { icon: Layers, title: "Modular by year & block", desc: "Content structured across MBBS years 1–5 and organized into clear curriculum blocks." },
  { icon: BookOpen, title: "Notes & past papers", desc: "PDF notes and previous exam papers to review at your own pace." },
  { icon: Video, title: "Video lectures", desc: "Focused lectures for core topics, embedded from trusted educators." },
  { icon: Brain, title: "Quizzes & flashcards", desc: "MCQ practice with explanations, plus flashcards for active recall." },
  { icon: Stethoscope, title: "Clinical & OSPE", desc: "Case studies and OSPE material to prepare for clinical assessments." },
  { icon: Trophy, title: "Progress & leaderboard", desc: "Daily streaks, stats, and friendly rankings within your block." },
];

function PlayIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M4.5 3.3v17.4c0 .7.8 1.2 1.4.8l14.3-8.7c.6-.4.6-1.3 0-1.7L5.9 2.5c-.6-.4-1.4.1-1.4.8z" />
    </svg>
  );
}
