export type HeroContent = {
  trustLabel: string;
  headline: string;
  highlightedWords: string[];
  subtitle: string;
  primaryCta: {
    label: string;
    href: string;
  };
  secondaryCta: {
    label: string;
    href: string;
  };
};

export const heroContent: HeroContent = {
  trustLabel: "Crimson motion systems / portfolio-grade interaction",
  headline: "Design motion that feels engineered, cinematic, and alive.",
  highlightedWords: ["motion", "engineered", "cinematic"],
  subtitle:
    "KineticCrimson is a premium motion playground for expressive interfaces, precise choreography, and technical animation experiments.",
  primaryCta: {
    label: "Explore Motion",
    href: "#motion-system",
  },
  secondaryCta: {
    label: "View System",
    href: "#performance",
  },
};
