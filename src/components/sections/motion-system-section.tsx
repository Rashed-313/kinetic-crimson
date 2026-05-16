"use client";

import { motion } from "motion/react";
import { Code2, Gauge, Layers3, MousePointer2 } from "lucide-react";
import { useClientMotion } from "@/components/animation/use-client-motion";
import { AnimatedDivider } from "@/components/ui/animated-divider";
import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/ui/container";
import { GlowCard } from "@/components/ui/glow-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { motionTechniques } from "@/data";
import type { AnimationLibrary, MotionTechnique } from "@/data";
import { cn } from "@/lib/cn";

const libraryTone: Record<AnimationLibrary, string> = {
  Motion: "border-crimson-500/45 bg-crimson-500/12 text-crimson-200",
  GSAP: "border-emerald-300/25 bg-emerald-300/[0.08] text-emerald-100",
  "Anime.js": "border-sky-300/25 bg-sky-300/[0.08] text-sky-100",
  CSS: "border-bone-100/20 bg-bone-100/[0.08] text-bone-100",
};

const sectionStats = [
  { icon: Layers3, label: "Technique stack", value: "10 modules" },
  { icon: Gauge, label: "Motion priority", value: "Transform / opacity" },
  { icon: MousePointer2, label: "Interaction rule", value: "Intent first" },
];

export function MotionSystemSection() {
  const canAnimate = useClientMotion();

  return (
    <Container as="section" id="motion-system" className="relative py-16 sm:py-20 lg:py-28">
      <div className="pointer-events-none absolute inset-x-6 top-16 h-px bg-gradient-to-r from-transparent via-crimson-500/25 to-transparent" />

      <div className="grid gap-10 lg:grid-cols-[minmax(0,0.76fr)_minmax(320px,0.24fr)] lg:items-end">
        <SectionHeading
          kicker="Motion System"
          title="A technical grammar for cinematic interface motion."
          description="KineticCrimson demonstrates motion as a controlled system: readable, responsive, and expressive without drowning the interface in effects."
        />

        <GlowCard className="p-5">
          <div className="space-y-4">
            {sectionStats.map((stat) => (
              <div key={stat.label} className="flex items-center justify-between gap-4">
                <span className="flex items-center gap-3 text-sm text-bone-300">
                  <span className="flex size-8 items-center justify-center rounded-lg border border-crimson-500/20 bg-crimson-500/10 text-crimson-300">
                    <stat.icon size={15} aria-hidden="true" />
                  </span>
                  {stat.label}
                </span>
                <span className="text-right font-mono text-xs text-bone-50">{stat.value}</span>
              </div>
            ))}
          </div>
        </GlowCard>
      </div>

      <AnimatedDivider className="my-10" />

      <motion.div
        key={canAnimate ? "motion-system-grid" : "motion-system-static"}
        className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3"
        initial={canAnimate ? "hidden" : false}
        whileInView={canAnimate ? "visible" : undefined}
        viewport={{ once: true, margin: "-120px" }}
        variants={{
          hidden: {},
          visible: {
            transition: {
              staggerChildren: 0.055,
            },
          },
        }}
      >
        {motionTechniques.map((technique, index) => (
          <TechniqueCard key={technique.title} technique={technique} index={index} canAnimate={canAnimate} />
        ))}
      </motion.div>
    </Container>
  );
}

type TechniqueCardProps = {
  technique: MotionTechnique;
  index: number;
  canAnimate: boolean;
};

function TechniqueCard({ technique, index, canAnimate }: TechniqueCardProps) {
  return (
    <motion.article
      variants={{
        hidden: { opacity: 0, y: 22 },
        visible: { opacity: 1, y: 0 },
      }}
      transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
      whileHover={canAnimate ? { y: -6, scale: 1.01 } : undefined}
      className="h-full"
    >
      <GlowCard className="flex h-full flex-col p-5 transition duration-300 hover:border-crimson-500/35 hover:shadow-crimson">
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="font-mono text-[0.68rem] text-bone-500">{String(index + 1).padStart(2, "0")}</span>
            <h3 className="mt-3 text-xl font-bold text-bone-50">{technique.title}</h3>
          </div>
          <Badge className={cn("shrink-0 normal-case tracking-normal", libraryTone[technique.librarySuggestion])}>
            {technique.librarySuggestion}
          </Badge>
        </div>

        <p className="mt-5 text-sm leading-6 text-bone-300">{technique.explanation}</p>

        <div className="mt-6 space-y-4 border-t border-white/10 pt-5">
          <TechniqueDetail label="Best use" value={technique.bestUse} />
          <motion.div
            className="border-t border-white/10 pt-4 opacity-80 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100 sm:translate-y-1"
            initial={canAnimate ? { opacity: 0.72, y: 4 } : false}
            whileHover={canAnimate ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.22 }}
          >
            <TechniqueDetail label="Risk if overused" value={technique.riskIfOverused} muted />
          </motion.div>
        </div>

        <div className="mt-auto pt-6">
          <div className="relative h-16 overflow-hidden rounded-lg border border-white/10 bg-abyss-950/70">
            <div className="absolute inset-0 bg-kinetic-grid bg-[length:18px_18px] opacity-25" />
            <div className="absolute left-5 top-1/2 h-px w-[72%] -translate-y-1/2 bg-gradient-to-r from-transparent via-crimson-500/80 to-transparent" />
            <Code2 className="absolute right-5 top-1/2 -translate-y-1/2 text-crimson-300/70" size={17} />
          </div>
        </div>
      </GlowCard>
    </motion.article>
  );
}

type TechniqueDetailProps = {
  label: string;
  value: string;
  muted?: boolean;
};

function TechniqueDetail({ label, value, muted = false }: TechniqueDetailProps) {
  return (
    <div>
      <p className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-crimson-300">{label}</p>
      <p className={cn("mt-2 text-sm leading-6", muted ? "text-bone-500" : "text-bone-200")}>{value}</p>
    </div>
  );
}
