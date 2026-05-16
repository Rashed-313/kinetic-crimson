"use client";

import { motion } from "motion/react";
import { Activity, Cpu, Orbit } from "lucide-react";
import { StaggeredWords } from "@/components/animation/staggered-words";
import { useClientMotion } from "@/components/animation/use-client-motion";
import { AnimatedDivider } from "@/components/ui/animated-divider";
import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/ui/container";
import { GlowCard } from "@/components/ui/glow-card";
import { GradientButton } from "@/components/ui/gradient-button";
import { heroContent } from "@/data";

const particles = [
  { x: "8%", y: "18%", size: "size-1", delay: 0.2 },
  { x: "18%", y: "72%", size: "size-1.5", delay: 0.7 },
  { x: "42%", y: "14%", size: "size-1", delay: 0.4 },
  { x: "74%", y: "20%", size: "size-1.5", delay: 1.0 },
  { x: "88%", y: "66%", size: "size-1", delay: 0.5 },
  { x: "58%", y: "82%", size: "size-1", delay: 0.9 },
];

const telemetry = [
  { icon: Activity, label: "Motion quality", value: "95+" },
  { icon: Cpu, label: "Render target", value: "60fps" },
  { icon: Orbit, label: "Interaction layer", value: "Live" },
];

export function HeroSection() {
  const canAnimate = useClientMotion();

  return (
    <Container
      as="section"
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden pb-16 pt-28 sm:pt-32 lg:pb-20"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-[-8%] top-[18%] h-px w-[44rem] rotate-[112deg] bg-gradient-to-r from-transparent via-crimson-500/35 to-transparent" />
        <div className="absolute bottom-[14%] right-[-12%] h-px w-[48rem] rotate-[-8deg] bg-gradient-to-r from-transparent via-crimson-500/30 to-transparent" />
        <div className="absolute right-[4%] top-[18%] size-72 rounded-full border border-crimson-500/10" />
      </div>

      <div className="absolute inset-0 hidden sm:block" aria-hidden="true">
        {particles.map((particle) => (
          <motion.span
            key={`${particle.x}-${particle.y}`}
            className={`absolute ${particle.size} rounded-full bg-crimson-300/70 shadow-crimson`}
            style={{ left: particle.x, top: particle.y }}
            initial={canAnimate ? { opacity: 0.12, y: 0 } : false}
            animate={canAnimate ? { opacity: [0.12, 0.58, 0.18], y: [0, -10, 0] } : undefined}
            transition={{ duration: 5.5, delay: particle.delay, repeat: Infinity, ease: "easeInOut" }}
          />
        ))}
      </div>

      <GlowCard intensity="strong" className="w-full p-5 sm:p-8 lg:p-10">
        <div className="grid min-h-[640px] gap-10 lg:grid-cols-[minmax(0,0.98fr)_minmax(360px,0.8fr)] lg:items-center">
          <div>
            <motion.div
              initial={canAnimate ? { opacity: 0, y: 16 } : false}
              animate={canAnimate ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            >
              <Badge>{heroContent.trustLabel}</Badge>
            </motion.div>

            <h1 className="mt-7 max-w-[12ch] text-display-xl font-black text-bone-50">
              <StaggeredWords text={heroContent.headline} highlightedWords={heroContent.highlightedWords} />
            </h1>

            <motion.p
              className="mt-6 max-w-2xl text-lead text-bone-300"
              initial={canAnimate ? { opacity: 0, y: 18 } : false}
              animate={canAnimate ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.62, delay: 0.58, ease: [0.16, 1, 0.3, 1] }}
            >
              {heroContent.subtitle}
            </motion.p>

            <motion.div
              className="mt-9 flex flex-col gap-3 sm:flex-row"
              initial={canAnimate ? { opacity: 0, y: 18 } : false}
              animate={canAnimate ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.62, delay: 0.72, ease: [0.16, 1, 0.3, 1] }}
            >
              <GradientButton
                href={heroContent.primaryCta.href}
                className="relative overflow-hidden transition-transform hover:scale-[1.025] active:scale-[0.985]"
              >
                {heroContent.primaryCta.label}
              </GradientButton>
              <GradientButton href={heroContent.secondaryCta.href} variant="secondary">
                {heroContent.secondaryCta.label}
              </GradientButton>
            </motion.div>
          </div>

          <motion.div
            className="relative"
            initial={canAnimate ? { opacity: 0, y: 24 } : false}
            animate={canAnimate ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.72, delay: 0.36, ease: [0.16, 1, 0.3, 1] }}
          >
            <GlowCard className="bg-abyss-950/66 p-5">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-crimson-300">
                    Crimson Engine Preview
                  </p>
                  <p className="mt-2 text-sm text-bone-500">Hero motion scaffold</p>
                </div>
                <span className="size-2 rounded-full bg-crimson-500 shadow-crimson" />
              </div>

              <AnimatedDivider className="my-5" />

              <div className="relative min-h-72 overflow-hidden rounded-lg border border-white/10 bg-abyss-950">
                <div className="absolute inset-0 bg-kinetic-grid bg-[length:28px_28px] opacity-35" />
                <motion.div
                  className="absolute left-1/2 top-1/2 size-36 -translate-x-1/2 -translate-y-1/2 rounded-full border border-crimson-500/35 shadow-crimson"
                  animate={canAnimate ? { opacity: [0.45, 0.88, 0.45], scale: [1, 1.04, 1] } : undefined}
                  transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
                />
                <motion.div
                  className="absolute left-1/2 top-1/2 h-px w-[74%] -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-transparent via-crimson-500 to-transparent"
                  animate={canAnimate ? { opacity: [0.28, 0.74, 0.28], x: [-12, 12, -12] } : undefined}
                  transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut" }}
                />
                <div className="absolute bottom-8 left-8 right-8 grid gap-3">
                  {telemetry.map((item) => (
                    <div
                      key={item.label}
                      className="flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.035] px-4 py-3"
                    >
                      <span className="flex items-center gap-3 text-sm text-bone-300">
                        <item.icon size={16} className="text-crimson-300" aria-hidden="true" />
                        {item.label}
                      </span>
                      <span className="font-mono text-xs text-bone-50">{item.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </GlowCard>
          </motion.div>
        </div>
      </GlowCard>
    </Container>
  );
}
