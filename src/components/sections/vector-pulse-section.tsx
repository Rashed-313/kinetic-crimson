"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import anime from "animejs";
import { RotateCcw, Zap } from "lucide-react";
import { useIsCoarsePointer } from "@/components/animation/use-pointer-mode";
import { AnimatedDivider } from "@/components/ui/animated-divider";
import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/ui/container";
import { GlowCard } from "@/components/ui/glow-card";
import { GradientButton } from "@/components/ui/gradient-button";
import { SectionHeading } from "@/components/ui/section-heading";
import { vectorPulseContent } from "@/data";

export function VectorPulseSection() {
  const scope = useRef<HTMLDivElement | null>(null);
  const timeline = useRef<ReturnType<typeof anime.timeline> | null>(null);
  const [reduceMotion, setReduceMotion] = useState(false);
  const isCoarsePointer = useIsCoarsePointer();

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncPreference = () => setReduceMotion(media.matches);

    syncPreference();
    media.addEventListener("change", syncPreference);

    return () => media.removeEventListener("change", syncPreference);
  }, []);

  const resetStaticState = useCallback(() => {
    if (!scope.current) {
      return;
    }

    const paths = scope.current.querySelectorAll<SVGPathElement>(".pulse-path");
    paths.forEach((path) => {
      path.style.strokeDasharray = "1";
      path.style.strokeDashoffset = "0";
      path.style.opacity = "0.78";
    });

    scope.current.querySelectorAll<SVGCircleElement>(".pulse-node").forEach((node) => {
      node.style.opacity = "1";
      node.style.transform = "scale(1)";
    });

    scope.current.querySelectorAll<SVGCircleElement>(".energy-dot").forEach((dot) => {
      dot.style.opacity = "0.55";
      dot.style.transform = "translateX(0)";
    });
  }, []);

  const playPulse = useCallback(() => {
    if (!scope.current) {
      return;
    }

    timeline.current?.pause();
    anime.remove(scope.current.querySelectorAll("*"));

    if (reduceMotion) {
      resetStaticState();
      return;
    }

    const paths = scope.current.querySelectorAll<SVGPathElement>(".pulse-path");
    const nodes = scope.current.querySelectorAll<SVGCircleElement>(".pulse-node");
    const dots = scope.current.querySelectorAll<SVGCircleElement>(".energy-dot");

    paths.forEach((path) => {
      const length = path.getTotalLength();
      path.style.strokeDasharray = `${length}`;
      path.style.strokeDashoffset = `${length}`;
      path.style.opacity = "0.35";
    });

    anime.set(nodes, { opacity: 0.28, scale: 0.82, transformOrigin: "center" });
    anime.set(dots, { opacity: 0, translateX: -22 });

    const durationScale = isCoarsePointer ? 0.72 : 1;
    const overlap = (value: number) => `-=${Math.round(value * durationScale)}`;

    timeline.current = anime
      .timeline({
        autoplay: true,
        easing: "easeOutExpo",
      })
      .add({
        targets: paths,
        strokeDashoffset: [anime.setDashoffset, 0],
        opacity: [0.35, 0.9],
        duration: 1200 * durationScale,
        delay: anime.stagger(120 * durationScale),
      })
      .add(
        {
          targets: nodes,
          opacity: [0.28, 1],
          scale: [0.82, 1.18, 1],
          duration: 760 * durationScale,
          delay: anime.stagger(90 * durationScale),
        },
        overlap(760),
      )
      .add(
        {
          targets: dots,
          opacity: [0, 0.88, 0.2],
          translateX: [-22, 38],
          duration: 980 * durationScale,
          delay: anime.stagger(120 * durationScale),
        },
        overlap(520),
      )
      .add(
        {
          targets: ".pulse-core",
          opacity: [0.28, 0.9, 0.38],
          scale: [0.96, 1.04, 1],
          duration: 900 * durationScale,
        },
        overlap(680),
      );
  }, [isCoarsePointer, reduceMotion, resetStaticState]);

  useEffect(() => {
    playPulse();

    return () => {
      timeline.current?.pause();
      if (scope.current) {
        anime.remove(scope.current.querySelectorAll("*"));
      }
    };
  }, [playPulse]);

  return (
    <Container as="section" id="vector-pulse" className="relative py-16 sm:py-20 lg:py-28">
      <div className="grid gap-10 lg:grid-cols-[minmax(340px,0.95fr)_minmax(0,1.05fr)] lg:items-center">
        <GlowCard intensity="strong" className="p-5 sm:p-7">
          <div ref={scope} className="relative overflow-hidden rounded-lg border border-white/10 bg-abyss-950 p-4">
            <div className="absolute inset-0 bg-kinetic-grid bg-[length:26px_26px] opacity-25" />
            <svg
              viewBox="0 0 640 420"
              role="img"
              aria-label="Animated crimson vector pulse signal"
              className="relative min-h-[20rem] w-full"
            >
              <defs>
                <filter id="crimsonGlow">
                  <feGaussianBlur stdDeviation="4" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              <path
                className="pulse-path"
                d="M64 260 C145 116 225 120 310 210 S460 320 576 144"
                fill="none"
                stroke="#ff244f"
                strokeWidth="3"
                strokeLinecap="round"
                filter="url(#crimsonGlow)"
              />
              <path
                className="pulse-path"
                d="M72 318 C170 266 218 320 306 250 S462 176 568 236"
                fill="none"
                stroke="rgba(255,255,255,0.58)"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              <path
                className="pulse-path"
                d="M116 142 L224 142 L284 210 L376 210 L430 144 L534 144"
                fill="none"
                stroke="rgba(255,36,79,0.72)"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              <circle className="pulse-core" cx="320" cy="212" r="66" fill="none" stroke="rgba(255,36,79,0.25)" />
              <circle className="pulse-core" cx="320" cy="212" r="108" fill="none" stroke="rgba(255,255,255,0.08)" />

              {[64, 224, 310, 430, 576].map((cx, index) => (
                <circle
                  key={cx}
                  className="pulse-node"
                  cx={cx}
                  cy={index === 0 ? 260 : index === 1 ? 142 : index === 2 ? 210 : index === 3 ? 144 : 144}
                  r="8"
                  fill={index === 2 ? "#ff244f" : "#f7f3f3"}
                  filter="url(#crimsonGlow)"
                />
              ))}

              <circle className="energy-dot" cx="144" cy="260" r="4" fill="#ff244f" />
              <circle className="energy-dot" cx="328" cy="250" r="4" fill="#ff244f" />
              <circle className="energy-dot" cx="460" cy="144" r="4" fill="#ff244f" />
            </svg>
          </div>
        </GlowCard>

        <div>
          <SectionHeading
            kicker={vectorPulseContent.kicker}
            title={vectorPulseContent.title}
            description={vectorPulseContent.description}
          />

          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {vectorPulseContent.specs.map((spec) => (
              <GlowCard key={spec} className="p-4">
                <div className="flex items-center gap-3">
                  <span className="flex size-8 items-center justify-center rounded-lg border border-crimson-500/20 bg-crimson-500/12 text-crimson-300">
                    <Zap size={15} aria-hidden="true" />
                  </span>
                  <span className="text-sm text-bone-200">{spec}</span>
                </div>
              </GlowCard>
            ))}
          </div>

          <AnimatedDivider className="my-8" />

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={playPulse}
              className="group relative inline-flex min-h-11 items-center justify-center gap-2 overflow-hidden rounded-lg border border-crimson-500/80 bg-gradient-to-b from-crimson-500 to-crimson-700 px-5 py-3 text-sm font-bold text-white shadow-crimson transition duration-200 before:absolute before:inset-0 before:origin-left before:scale-x-0 before:bg-white/14 before:transition-transform before:duration-300 hover:before:scale-x-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-crimson-500/70 focus-visible:ring-offset-2 focus-visible:ring-offset-abyss-950 active:scale-[0.985]"
            >
              <span className="relative z-10 inline-flex items-center gap-2">
                {vectorPulseContent.replayLabel}
                <RotateCcw size={16} aria-hidden="true" />
              </span>
            </button>
            <Badge>Anime.js scoped SVG timeline</Badge>
          </div>
        </div>
      </div>
    </Container>
  );
}
