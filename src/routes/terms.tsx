import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHeader } from "@/components/site-layout";
import type { ReactNode } from "react";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms & Conditions — Modular MBBS" },
      { name: "description", content: "Terms and Conditions for using the Modular MBBS mobile application and related services." },
      { property: "og:title", content: "Terms & Conditions — Modular MBBS" },
      { property: "og:description", content: "Terms of use for Modular MBBS." },
      { property: "og:url", content: "/terms" },
    ],
    links: [{ rel: "canonical", href: "/terms" }],
  }),
  component: Terms,
});

function H2({ children }: { children: ReactNode }) {
  return <h2 className="font-display text-2xl sm:text-3xl text-primary mt-12 mb-3">{children}</h2>;
}
function P({ children }: { children: ReactNode }) {
  return <p className="text-muted-foreground leading-relaxed mb-4">{children}</p>;
}

function Terms() {
  return (
    <PageShell>
      <PageHeader eyebrow="Legal" title="Terms & Conditions" subtitle="Last updated: July 29, 2026" />
      <article className="mx-auto max-w-3xl px-5 sm:px-8 py-16">
        <P>
          These Terms &amp; Conditions ("Terms") govern your use of the Modular MBBS mobile
          application and related services (the "App"). By creating an account or using
          the App, you agree to these Terms.
        </P>
        <H2>1. Eligibility</H2>
        <P>The App is intended for MBBS students and adult learners. You must be of legal age to enter into a binding agreement in your jurisdiction, or have parental/guardian consent where required.</P>
        <H2>2. Accounts &amp; device binding</H2>
        <P>Access to the App is tied to your registered email and the device you sign in from. You are responsible for keeping your account secure and for all activity that occurs under it. Accounts may be limited to a maximum number of devices.</P>
        <H2>3. Acceptable use</H2>
        <P>You agree not to share, redistribute, resell, or reproduce any study content available in the App, and not to attempt to bypass access controls, scrape content, or interfere with the service. Violations may result in suspension or termination.</P>
        <H2>4. Content &amp; intellectual property</H2>
        <P>Study materials in the App — including notes, videos, quizzes, past papers, flashcards, and clinical content — are the property of Modular MBBS or its licensors and are provided for your personal, non-commercial study use only.</P>
        <H2>5. Access tiers</H2>
        <P>The App may offer demo and premium access levels. Premium or extended access, if offered, is managed by administrators. The App does not currently process payments through in-app purchases.</P>
        <H2>6. Disclaimers</H2>
        <P>Modular MBBS is a study and exam-preparation tool. Its content is educational and is not medical advice, diagnosis, or a substitute for clinical judgment. We do not guarantee any specific academic result.</P>
        <H2>7. Limitation of liability</H2>
        <P>To the maximum extent permitted by law, Modular MBBS and its contributors are not liable for any indirect, incidental, or consequential damages arising from your use of the App.</P>
        <H2>8. Changes to these Terms</H2>
        <P>We may update these Terms from time to time. Material changes will be communicated in the App or on this page. Continued use of the App after updates means you accept the revised Terms.</P>
        <H2>9. Contact</H2>
        <P>
          For questions about these Terms, contact us at{" "}
          <a href="mailto:abdul10761093174@gmail.com" className="text-accent hover:underline">abdul10761093174@gmail.com</a>{" "}
          or <a href="https://wa.me/923106078374" className="text-accent hover:underline">+92 310 6078374</a>.
        </P>
        <p className="mt-10 text-xs italic text-muted-foreground">
          This is a placeholder Terms document. Replace with your finalized legal text before publishing.
        </p>
      </article>
    </PageShell>
  );
}
