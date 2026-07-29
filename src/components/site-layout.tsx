import { Link } from "@tanstack/react-router";
import { ReactNode, useState } from "react";
import logo from "@/assets/modular-mbbs-logo.png.asset.json";
import { Menu, X, Mail, Phone } from "lucide-react";

const nav = [
  { to: "/", label: "Home" },
  { to: "/features", label: "Features" },
  { to: "/how-it-works", label: "How it works" },
  { to: "/about", label: "About" },
  { to: "/privacy", label: "Privacy" },
  { to: "/terms", label: "Terms" },
  { to: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-background/80 border-b border-border/60">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2.5 shrink-0">
          <img src={logo.url} alt="Modular MBBS" className="h-9 w-9 rounded-md object-cover" />
          <span className="font-display text-xl text-foreground leading-none">Modular MBBS</span>
        </Link>
        <nav className="hidden lg:flex items-center gap-7 text-sm text-muted-foreground">
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="hover:text-primary transition-colors"
              activeProps={{ className: "text-primary font-medium" }}
              activeOptions={{ exact: n.to === "/" }}
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <a
          href="#play-store"
          className="hidden sm:inline-flex items-center rounded-full bg-primary text-primary-foreground px-4 py-2 text-sm font-medium hover:opacity-90 transition"
        >
          Download App
        </a>
        <button
          className="lg:hidden p-2 -mr-2 text-primary"
          aria-label="Menu"
          onClick={() => setOpen(!open)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      {open && (
        <div className="lg:hidden border-t border-border/60 bg-background">
          <div className="px-5 py-4 flex flex-col gap-3">
            {nav.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                onClick={() => setOpen(false)}
                className="text-sm text-foreground/80 hover:text-primary"
              >
                {n.label}
              </Link>
            ))}
            <a
              href="#play-store"
              className="mt-2 inline-flex justify-center rounded-full bg-primary text-primary-foreground px-4 py-2.5 text-sm font-medium"
            >
              Download App
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-border/60 bg-muted/40">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 py-14 grid gap-10 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2.5">
            <img src={logo.url} alt="Modular MBBS" className="h-10 w-10 rounded-md" />
            <span className="font-display text-2xl text-foreground">Modular MBBS</span>
          </div>
          <p className="mt-4 text-sm text-muted-foreground max-w-sm">
            Medical exam prep for MBBS students — notes, video lectures, quizzes,
            past papers, flashcards, and clinical practice, organized by year and block.
          </p>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-foreground mb-3">Explore</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            {nav.slice(0, 5).map((n) => (
              <li key={n.to}>
                <Link to={n.to} className="hover:text-primary">{n.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-foreground mb-3">Support</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li className="flex items-center gap-2">
              <Mail className="h-4 w-4" />
              <a href="mailto:abdul10761093174@gmail.com" className="hover:text-primary break-all">
                abdul10761093174@gmail.com
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="h-4 w-4" />
              <a href="https://wa.me/923106078374" className="hover:text-primary">+92 310 6078374</a>
            </li>
            <li><Link to="/privacy" className="hover:text-primary">Privacy Policy</Link></li>
            <li><Link to="/terms" className="hover:text-primary">Terms &amp; Conditions</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border/60">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 py-5 flex flex-col sm:flex-row justify-between gap-2 text-xs text-muted-foreground">
          <p>© 2026 Modular MBBS. All rights reserved.</p>
          <p>Medical exam preparation for MBBS students.</p>
        </div>
      </div>
    </footer>
  );
}

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />
      <main className="flex-1">{children}</main>
      <SiteFooter />
    </div>
  );
}

export function PageHeader({ eyebrow, title, subtitle }: { eyebrow?: string; title: string; subtitle?: string }) {
  return (
    <section className="bg-hero relative overflow-hidden">
      <div className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-primary/30 blur-3xl animate-glow" />
      <div className="pointer-events-none absolute top-10 right-0 h-80 w-80 rounded-full bg-accent/20 blur-3xl animate-glow" />
      <div className="relative mx-auto max-w-5xl px-5 sm:px-8 pt-16 pb-14 sm:pt-24 sm:pb-20">
        {eyebrow && (
          <p className="text-xs uppercase tracking-[0.25em] text-accent font-medium mb-4">{eyebrow}</p>
        )}
        <h1 className="font-display text-4xl sm:text-6xl text-foreground leading-[1.05] animate-fade-up">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-5 max-w-2xl text-lg text-muted-foreground animate-fade-up">{subtitle}</p>
        )}
      </div>
    </section>
  );
}
