import { ArrowUpRight, RadioTower } from "lucide-react";
import { AnimatedDivider } from "@/components/ui/animated-divider";
import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/ui/container";
import { GlowCard } from "@/components/ui/glow-card";
import { GradientButton } from "@/components/ui/gradient-button";
import { finalCta } from "@/data";

export function FinalCtaSection() {
  return (
    <Container as="section" id="final-cta" className="pb-20 pt-16 sm:pb-24 sm:pt-20 lg:pb-32 lg:pt-28">
      <GlowCard intensity="strong" className="p-6 sm:p-8 lg:p-12">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.72fr)_minmax(280px,0.28fr)] lg:items-center">
          <div>
            <Badge>{finalCta.kicker}</Badge>
            <h2 className="mt-6 max-w-3xl text-section font-black text-bone-50">{finalCta.headline}</h2>
            <p className="mt-6 max-w-2xl text-lead text-bone-300">{finalCta.body}</p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <GradientButton href={finalCta.primaryCta.href}>{finalCta.primaryCta.label}</GradientButton>
              <GradientButton href={finalCta.secondaryCta.href} variant="secondary">
                {finalCta.secondaryCta.label}
              </GradientButton>
            </div>
          </div>

          <div className="rounded-lg border border-white/10 bg-abyss-950/70 p-5">
            <div className="flex items-center justify-between">
              <span className="flex size-11 items-center justify-center rounded-lg border border-crimson-500/20 bg-crimson-500/12 text-crimson-300 shadow-crimson">
                <RadioTower size={19} aria-hidden="true" />
              </span>
              <ArrowUpRight className="text-crimson-300" size={18} aria-hidden="true" />
            </div>
            <AnimatedDivider className="my-6" />
            <p className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-crimson-300">Ready state</p>
            <p className="mt-3 text-sm leading-6 text-bone-300">
              The visual system, content layer, and animation engines are separated, tuned, and ready to deploy.
            </p>
          </div>
        </div>
      </GlowCard>
    </Container>
  );
}
