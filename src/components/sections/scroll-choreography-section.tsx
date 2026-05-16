"use client";

import { useEffect, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Activity, RadioTower } from "lucide-react";
import { useIsCoarsePointer } from "@/components/animation/use-pointer-mode";
import { AnimatedDivider } from "@/components/ui/animated-divider";
import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/ui/container";
import { GlowCard } from "@/components/ui/glow-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { scrollStoryPanels } from "@/data";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function ScrollChoreographySection() {
  const scope = useRef<HTMLElement | null>(null);
  const [reduceMotion, setReduceMotion] = useState(false);
  const isCoarsePointer = useIsCoarsePointer();

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncPreference = () => setReduceMotion(media.matches);

    syncPreference();
    media.addEventListener("change", syncPreference);

    return () => media.removeEventListener("change", syncPreference);
  }, []);

  useGSAP(
    () => {
      if (reduceMotion) {
        gsap.set(".story-panel, .story-visual, .story-rail", { opacity: 1, y: 0, x: 0, scale: 1 });
        ScrollTrigger.getAll().forEach((trigger) => {
          if (trigger.trigger && scope.current?.contains(trigger.trigger as Node)) {
            trigger.kill();
          }
        });
        return;
      }

      const panels = gsap.utils.toArray<HTMLElement>(".story-panel");
      const visuals = gsap.utils.toArray<HTMLElement>(".story-visual");
      const rails = gsap.utils.toArray<HTMLElement>(".story-rail");

      gsap.set(panels, { opacity: 0.28, y: 28 });
      gsap.set(visuals, { opacity: 0.3, y: 20, scale: 0.98 });
      gsap.set(rails, { opacity: 0.25, scaleY: 0.7, transformOrigin: "top center" });

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: scope.current,
          start: isCoarsePointer ? "top 82%" : "top 70%",
          end: isCoarsePointer ? "bottom 55%" : "bottom 35%",
          scrub: isCoarsePointer ? 0.35 : 0.85,
        },
      });

      panels.forEach((panel, index) => {
        timeline
          .to(panel, { opacity: 1, y: 0, duration: 0.7, ease: "power2.out" }, index * 0.55)
          .to(visuals[index], { opacity: 1, y: 0, scale: 1, duration: 0.7, ease: "power2.out" }, index * 0.55)
          .to(rails[index], { opacity: 1, scaleY: 1, duration: 0.55, ease: "power2.out" }, index * 0.55)
          .to(panel, { opacity: index === panels.length - 1 ? 1 : 0.42, y: index === panels.length - 1 ? 0 : -12, duration: 0.55 }, index * 0.55 + 0.48);
      });

      gsap.to(".story-depth", {
        y: -42,
        opacity: 0.82,
        ease: "none",
        scrollTrigger: {
          trigger: scope.current,
          start: "top bottom",
          end: "bottom top",
          scrub: isCoarsePointer ? 0.35 : true,
        },
      });
    },
    { scope, dependencies: [reduceMotion, isCoarsePointer] },
  );

  return (
    <Container
      as="section"
      id="scroll-choreography"
      className="relative overflow-hidden py-16 sm:py-20 lg:py-28"
    >
      <section ref={scope} className="relative">
        <div className="story-depth pointer-events-none absolute right-0 top-24 hidden h-72 w-72 rounded-full border border-crimson-500/10 lg:block" />

        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.72fr)_minmax(300px,0.28fr)] lg:items-end">
          <SectionHeading
            kicker="Scroll Choreography"
            title="A GSAP timeline that turns scroll into a readable sequence."
            description="This section demonstrates controlled scroll storytelling: layered depth, progressive reveal, and a clean narrative handoff without excessive pinning."
          />

          <GlowCard className="p-5">
            <div className="flex items-center gap-3">
              <span className="flex size-10 items-center justify-center rounded-lg border border-crimson-500/20 bg-crimson-500/12 text-crimson-300 shadow-crimson">
                <RadioTower size={18} aria-hidden="true" />
              </span>
              <div>
                <p className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-crimson-300">
                  GSAP ScrollTrigger
                </p>
                <p className="mt-1 text-sm text-bone-500">Scoped timeline / transform-only flow</p>
              </div>
            </div>
          </GlowCard>
        </div>

        <AnimatedDivider className="my-10" />

        <div className="grid gap-4 lg:grid-cols-4">
          {scrollStoryPanels.map((panel, index) => (
            <StoryPanel key={panel.phase} panel={panel} index={index} />
          ))}
        </div>
      </section>
    </Container>
  );
}

type StoryPanelProps = {
  panel: (typeof scrollStoryPanels)[number];
  index: number;
};

function StoryPanel({ panel, index }: StoryPanelProps) {
  return (
    <GlowCard className="story-panel min-h-[26rem] p-5">
      <div className="flex h-full flex-col">
        <div className="flex items-start justify-between gap-4">
          <Badge>{panel.phase}</Badge>
          <span className="font-mono text-[0.68rem] text-bone-500">{String(index + 1).padStart(2, "0")}</span>
        </div>

        <div className="story-visual relative mt-8 h-28 overflow-hidden rounded-lg border border-white/10 bg-abyss-950">
          <div className="absolute inset-0 bg-kinetic-grid bg-[length:20px_20px] opacity-25" />
          <div className="story-rail absolute left-8 top-5 h-20 w-px bg-gradient-to-b from-crimson-500 via-crimson-500/50 to-transparent shadow-crimson" />
          <div className="absolute left-8 top-1/2 h-px w-[72%] -translate-y-1/2 bg-gradient-to-r from-crimson-500/80 to-transparent" />
          <Activity className="absolute right-6 top-1/2 -translate-y-1/2 text-crimson-300/75" size={18} />
        </div>

        <h3 className="mt-8 text-2xl font-bold text-bone-50">{panel.headline}</h3>
        <p className="mt-4 text-sm leading-6 text-bone-300">{panel.body}</p>

        <div className="mt-auto pt-8">
          <div className="border-t border-white/10 pt-4">
            <p className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-crimson-300">{panel.signal}</p>
          </div>
        </div>
      </div>
    </GlowCard>
  );
}
