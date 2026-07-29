import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHeader } from "@/components/site-layout";
import { BookOpen, Video, Brain, Stethoscope, Trophy, Layers, FileText, Sparkles, ShieldCheck } from "lucide-react";

export const Route = createFileRoute("/features")({
  head: () => ({
    meta: [
      { title: "Features — Modular MBBS" },
      { name: "description", content: "Explore Modular MBBS features: modular blocks, notes, video lectures, quizzes, past papers, flashcards, clinical/OSPE material, progress tracking, and leaderboard." },
      { property: "og:title", content: "Features — Modular MBBS" },
      { property: "og:description", content: "Notes, lectures, quizzes, flashcards, clinical practice, and progress tracking for MBBS students." },
      { property: "og:url", content: "/features" },
    ],
    links: [{ rel: "canonical", href: "/features" }],
  }),
  component: Features,
});

const features = [
  { icon: Layers, title: "Modular by year & block", body: "Content is organized around the MBBS curriculum — pick your year (1–5) and current block to focus on what matters right now." },
  { icon: FileText, title: "Notes & PDFs", body: "Concise, exam-focused notes you can read in-app or cache for offline study." },
  { icon: Video, title: "Video lectures", body: "Curated video content for core topics, embedded from trusted educators. Learn at your own pace." },
  { icon: Brain, title: "Quizzes & past papers", body: "MCQ sets with instant scoring, explanations for wrong answers, and past-paper practice for realistic prep." },
  { icon: BookOpen, title: "Flashcards", body: "Active-recall flashcards to lock in high-yield facts across subjects." },
  { icon: Stethoscope, title: "Clinical & OSPE", body: "Case studies and OSPE material for practical stations and clinical viva prep." },
  { icon: Trophy, title: "Leaderboard", body: "See how you rank within your block. Friendly competition keeps you consistent." },
  { icon: Sparkles, title: "Progress & streaks", body: "Daily activity streaks, accuracy stats, and weekly summaries so you always know where you stand." },
  { icon: ShieldCheck, title: "Demo & premium access", body: "Try the app in demo mode. Premium access is managed by administrators — no in-app payments required." },
];

function Features() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="Features"
        title="A complete study workflow for MBBS."
        subtitle="Every feature is designed to help you spend less time organizing and more time learning."
      />
      <section className="mx-auto max-w-7xl px-5 sm:px-8 py-16 sm:py-20">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <div key={f.title} className="bg-card border border-border/60 rounded-2xl p-7 hover:shadow-soft transition-shadow">
              <div className="h-12 w-12 rounded-xl bg-primary/5 text-primary grid place-items-center mb-5">
                <f.icon className="h-5 w-5" />
              </div>
              <h3 className="font-display text-2xl text-primary">{f.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{f.body}</p>
            </div>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
