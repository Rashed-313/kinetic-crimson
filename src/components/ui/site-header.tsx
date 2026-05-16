import Link from "next/link";
import { Container } from "@/components/ui/container";
import { GradientButton } from "@/components/ui/gradient-button";

const navItems = [
  { label: "System", href: "#motion-system" },
  { label: "Cards", href: "#interactive-cards" },
  { label: "Scroll", href: "#scroll-choreography" },
  { label: "Vector", href: "#vector-pulse" },
  { label: "Performance", href: "#performance" },
];

export function SiteHeader() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-abyss-950/72 backdrop-blur-xl">
      <Container className="flex min-h-16 items-center justify-between gap-5">
        <Link
          href="#hero"
          className="flex items-center gap-3 font-bold text-bone-50 transition hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-crimson-500/70 focus-visible:ring-offset-2 focus-visible:ring-offset-abyss-950"
        >
          <span className="relative size-8 overflow-hidden rounded-lg border border-white/20 bg-crimson-500/15 shadow-crimson">
            <span className="absolute left-1/2 top-1/2 h-10 w-1.5 -translate-x-1/2 -translate-y-1/2 rotate-45 bg-crimson-500" />
          </span>
          <span>KineticCrimson</span>
        </Link>

        <nav className="hidden items-center gap-5 text-sm text-bone-300 lg:flex" aria-label="Primary navigation">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-md px-1.5 py-1 transition hover:bg-white/[0.035] hover:text-bone-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-crimson-500/70"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <GradientButton href="#final-cta" variant="secondary" className="min-h-9 px-4 py-2">
          Signal
        </GradientButton>
      </Container>
    </header>
  );
}
