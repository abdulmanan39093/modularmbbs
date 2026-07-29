import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell, PageHeader } from "@/components/site-layout";

export const Route = createFileRoute("/how-it-works")({
  head: () => ({
    meta: [
      { title: "How it works — Modular MBBS" },
      { name: "description", content: "Get started with Modular MBBS in four steps: download the app, sign up with email, choose your year and block, and start studying." },
      { property: "og:title", content: "How it works — Modular MBBS" },
      { property: "og:description", content: "Four simple steps to start preparing for MBBS exams with Modular MBBS." },
      { property: "og:url", content: "/how-it-works" },
    ],
    links: [{ rel: "canonical", href: "/how-it-works" }],
  }),
  component: HowItWorks,
});

const steps = [
  { n: "01", title: "Download the app", body: "Install Modular MBBS from Google Play on your Android device." },
  { n: "02", title: "Sign up with email", body: "Create your account with your email — no password required. Your account is bound to your device for security." },
  { n: "03", title: "Choose your year & block", body: "Select your MBBS year (1–5) and current curriculum block so the app can show relevant content." },
  { n: "04", title: "Study with notes, videos & quizzes", body: "Read notes, watch lectures, practice MCQs, revise flashcards, and track your progress every day." },
];

function HowItWorks() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="How it works"
        title="Four steps to start studying."
        subtitle="Modular MBBS is designed to get out of your way. You'll be studying in minutes."
      />
      <section className="mx-auto max-w-4xl px-5 sm:px-8 py-16 sm:py-20">
        <ol className="space-y-6">
          {steps.map((s) => (
            <li key={s.n} className="grid grid-cols-[auto_1fr] gap-6 sm:gap-8 items-start bg-card border border-border/60 rounded-2xl p-6 sm:p-8">
              <span className="font-display text-4xl sm:text-5xl text-accent leading-none">{s.n}</span>
              <div className="min-w-0">
                <h3 className="font-display text-2xl sm:text-3xl text-primary">{s.title}</h3>
                <p className="mt-2 text-muted-foreground">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="mt-12 text-center">
          <Link to="/download" className="inline-flex items-center rounded-full bg-primary text-primary-foreground px-6 py-3.5 text-sm font-medium shadow-elegant hover:opacity-90">
            Get the app
          </Link>
        </div>
      </section>
    </PageShell>
  );
}
