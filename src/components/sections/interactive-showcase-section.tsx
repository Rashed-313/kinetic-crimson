"use client";

import { motion } from "motion/react";
import { ArrowUpRight, Crosshair, Layers3, Sparkles } from "lucide-react";
import { SpotlightCard } from "@/components/animation/spotlight-card";
import { useClientMotion } from "@/components/animation/use-client-motion";
import { AnimatedDivider } from "@/components/ui/animated-divider";
import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/ui/container";
import { GlowCard } from "@/components/ui/glow-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { featureCards } from "@/data";

const showcaseSignals = [
  "Pointer-aware spotlight",
  "Tap-safe feedback",
  "No layout shift",
];

export function InteractiveShowcaseSection() {
  const canAnimate = useClientMotion();

  return (
    <Container as="section" id="interactive-cards" className="relative py-16 sm:py-20 lg:py-28">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,0.78fr)_minmax(300px,0.22fr)] lg:items-end">
        <SectionHeading
          kicker="Interactive Cards"
          title="A tactile showcase layer for precise interface response."
          description="Cards react to intent through restrained light, lift, and feedback. The interaction is technical, quiet, and built to preserve layout stability."
        />

        <GlowCard className="p-5">
          <div className="flex items-center gap-3">
            <span className="flex size-10 items-center justify-center rounded-lg border border-crimson-500/20 bg-crimson-500/12 text-crimson-300 shadow-crimson">
              <Crosshair size={18} aria-hidden="true" />
            </span>
            <div>
              <p className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-crimson-300">Input Layer</p>
              <p className="mt-1 text-sm text-bone-500">Desktop pointer / mobile tap</p>
            </div>
          </div>
        </GlowCard>
      </div>

      <AnimatedDivider className="my-10" />

      <motion.div
        key={canAnimate ? "interactive-grid" : "interactive-static"}
        className="grid gap-4 md:grid-cols-2 xl:grid-cols-4"
        initial={canAnimate ? "hidden" : false}
        whileInView={canAnimate ? "visible" : undefined}
        viewport={{ once: true, margin: "-120px" }}
        variants={{
          hidden: {},
          visible: {
            transition: {
              staggerChildren: 0.07,
            },
          },
        }}
      >
        {featureCards.map((card, index) => (
          <motion.div
            key={card.title}
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0 },
            }}
            transition={{ duration: 0.46, ease: [0.16, 1, 0.3, 1] }}
          >
            <SpotlightCard>
              <div className="flex min-h-72 flex-col">
                <div className="flex items-start justify-between gap-4">
                  <Badge>{card.label}</Badge>
                  <span className="font-mono text-[0.68rem] text-bone-500">{String(index + 1).padStart(2, "0")}</span>
                </div>

                <div className="mt-8 flex size-12 items-center justify-center rounded-lg border border-crimson-500/20 bg-crimson-500/12 text-crimson-300 shadow-crimson">
                  {index % 2 === 0 ? <Layers3 size={20} aria-hidden="true" /> : <Sparkles size={20} aria-hidden="true" />}
                </div>

                <h3 className="mt-6 text-2xl font-bold text-bone-50">{card.title}</h3>
                <p className="mt-4 text-sm leading-6 text-bone-300">{card.description}</p>

                <div className="mt-auto pt-8">
                  <div className="flex items-center justify-between border-t border-white/10 pt-4">
                    <span className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-crimson-300">
                      Interaction ready
                    </span>
                    <ArrowUpRight
                      size={17}
                      className="text-crimson-300 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </div>
            </SpotlightCard>
          </motion.div>
        ))}
      </motion.div>

      <div className="mt-8 flex flex-wrap gap-3">
        {showcaseSignals.map((signal) => (
          <span
            key={signal}
            className="rounded-full border border-white/10 bg-white/[0.035] px-4 py-2 font-mono text-[0.68rem] uppercase tracking-[0.14em] text-bone-300"
          >
            {signal}
          </span>
        ))}
      </div>
    </Container>
  );
}
