import { Gauge, ShieldCheck } from "lucide-react";
import { AnimatedDivider } from "@/components/ui/animated-divider";
import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/ui/container";
import { GlowCard } from "@/components/ui/glow-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { performanceConcepts, stats } from "@/data";

export function PerformanceSection() {
  return (
    <Container as="section" id="performance" className="py-16 sm:py-20 lg:py-28">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,0.72fr)_minmax(300px,0.28fr)] lg:items-end">
        <SectionHeading
          kicker="Performance"
          title="Motion that stays sharp under real interaction."
          description="KineticCrimson keeps the cinematic layer disciplined: transform-first movement, reduced-motion support, mobile restraint, and clear timing hierarchy."
        />

        <GlowCard className="p-5">
          <div className="flex items-center gap-3">
            <span className="flex size-10 items-center justify-center rounded-lg border border-crimson-500/20 bg-crimson-500/12 text-crimson-300 shadow-crimson">
              <Gauge size={18} aria-hidden="true" />
            </span>
            <div>
              <p className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-crimson-300">Quality Gate</p>
              <p className="mt-1 text-sm text-bone-300">Fast, readable, responsive</p>
            </div>
          </div>
        </GlowCard>
      </div>

      <AnimatedDivider className="my-10" />

      <div className="grid gap-4 lg:grid-cols-3">
        {performanceConcepts.map((concept) => (
          <GlowCard key={concept.title} className="p-5">
            <div className="flex items-start gap-3">
              <span className="mt-1 flex size-9 shrink-0 items-center justify-center rounded-lg border border-crimson-500/20 bg-crimson-500/12 text-crimson-300">
                <ShieldCheck size={16} aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-lg font-bold text-bone-50">{concept.title}</h3>
                <p className="mt-3 text-sm leading-6 text-bone-300">{concept.explanation}</p>
              </div>
            </div>

            <div className="mt-6 border-t border-white/10 pt-5">
              <p className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-crimson-300">Implementation</p>
              <p className="mt-2 text-sm leading-6 text-bone-300">{concept.implementationNote}</p>
            </div>
          </GlowCard>
        ))}
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-4">
        {stats.map((stat) => (
          <GlowCard key={stat.label} className="p-5">
            <p className="font-mono text-3xl font-bold text-bone-50">{stat.value}</p>
            <Badge className="mt-4">{stat.label}</Badge>
            <p className="mt-4 text-sm leading-6 text-bone-300">{stat.description}</p>
          </GlowCard>
        ))}
      </div>
    </Container>
  );
}
