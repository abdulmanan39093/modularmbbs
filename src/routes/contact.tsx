import { createFileRoute } from "@tanstack/react-router";
import { PageShell, PageHeader } from "@/components/site-layout";
import { Mail, Phone, MessageCircle } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact & Support — Modular MBBS" },
      { name: "description", content: "Get help with Modular MBBS. Contact us by email at abdul10761093174@gmail.com or WhatsApp at +92 310 6078374." },
      { property: "og:title", content: "Contact Modular MBBS" },
      { property: "og:description", content: "Support for Modular MBBS users — email and WhatsApp." },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: Contact,
});

function Contact() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="Support"
        title="We're here to help."
        subtitle="Reach out for account help, access questions, or feedback. We typically respond within 24 hours."
      />
      <section className="mx-auto max-w-4xl px-5 sm:px-8 py-16 sm:py-20 grid sm:grid-cols-2 gap-5">
        <a
          href="mailto:abdul10761093174@gmail.com"
          className="bg-card border border-border/60 rounded-2xl p-8 hover:shadow-soft transition-shadow"
        >
          <div className="h-12 w-12 rounded-xl bg-primary/5 text-primary grid place-items-center mb-5">
            <Mail className="h-5 w-5" />
          </div>
          <h3 className="font-display text-2xl text-primary">Email</h3>
          <p className="mt-2 text-sm text-muted-foreground break-all">abdul10761093174@gmail.com</p>
        </a>
        <a
          href="https://wa.me/923106078374"
          className="bg-card border border-border/60 rounded-2xl p-8 hover:shadow-soft transition-shadow"
        >
          <div className="h-12 w-12 rounded-xl bg-primary/5 text-primary grid place-items-center mb-5">
            <MessageCircle className="h-5 w-5" />
          </div>
          <h3 className="font-display text-2xl text-primary">WhatsApp</h3>
          <p className="mt-2 text-sm text-muted-foreground">+92 310 6078374</p>
        </a>
        <a
          href="tel:+923106078374"
          className="bg-card border border-border/60 rounded-2xl p-8 hover:shadow-soft transition-shadow sm:col-span-2"
        >
          <div className="h-12 w-12 rounded-xl bg-primary/5 text-primary grid place-items-center mb-5">
            <Phone className="h-5 w-5" />
          </div>
          <h3 className="font-display text-2xl text-primary">Phone</h3>
          <p className="mt-2 text-sm text-muted-foreground">+92 310 6078374</p>
        </a>
      </section>
      <section className="mx-auto max-w-3xl px-5 sm:px-8 pb-24">
        <div className="rounded-2xl bg-muted/50 border border-border/60 p-6 text-sm text-muted-foreground">
          <p className="font-medium text-foreground">Account deletion requests</p>
          <p className="mt-1">
            To delete your account and associated personal data, email{" "}
            <a href="mailto:abdul10761093174@gmail.com" className="text-accent hover:underline">
              abdul10761093174@gmail.com
            </a>{" "}
            with the subject line <em>"Account Deletion Request"</em> from the email address you used
            to sign up. See our <a href="/privacy" className="text-accent hover:underline">Privacy Policy</a> for details.
          </p>
        </div>
      </section>
    </PageShell>
  );
}
