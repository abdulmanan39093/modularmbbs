import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHeader } from "@/components/site-layout";
import { Smartphone, Apple } from "lucide-react";

export const Route = createFileRoute("/download")({
  head: () => ({
    meta: [
      { title: "Download — Modular MBBS" },
      { name: "description", content: "Download Modular MBBS on Google Play. Start your MBBS exam prep with notes, lectures, quizzes, and clinical material." },
      { property: "og:title", content: "Download Modular MBBS" },
      { property: "og:description", content: "Get Modular MBBS on Android via Google Play. iOS coming soon." },
      { property: "og:url", content: "/download" },
    ],
    links: [{ rel: "canonical", href: "/download" }],
  }),
  component: Download,
});

function Download() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="Download"
        title="Get Modular MBBS on your phone."
        subtitle="Available on Google Play for Android. iOS coming soon."
      />
      <section className="mx-auto max-w-4xl px-5 sm:px-8 py-16 sm:py-20 grid sm:grid-cols-2 gap-5">
        <a
          href="#play-store"
          className="group bg-card border border-border/60 rounded-2xl p-8 hover:shadow-soft transition-shadow"
        >
          <div className="h-12 w-12 rounded-xl bg-primary text-primary-foreground grid place-items-center mb-5">
            <Smartphone className="h-5 w-5" />
          </div>
          <h3 className="font-display text-2xl text-primary">Google Play</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            Install on any modern Android device. Free to try in demo mode.
          </p>
          <span className="mt-6 inline-flex items-center text-sm text-accent group-hover:underline underline-offset-4">
            Download now →
          </span>
        </a>
        <div className="bg-muted/50 border border-border/60 rounded-2xl p-8">
          <div className="h-12 w-12 rounded-xl bg-secondary text-secondary-foreground grid place-items-center mb-5">
            <Apple className="h-5 w-5" />
          </div>
          <h3 className="font-display text-2xl text-primary">iOS</h3>
          <p className="mt-2 text-sm text-muted-foreground">Coming soon.</p>
        </div>
      </section>
    </PageShell>
  );
}
