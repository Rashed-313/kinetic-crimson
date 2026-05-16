export type FinalCtaContent = {
  kicker: string;
  headline: string;
  body: string;
  primaryCta: {
    label: string;
    href: string;
  };
  secondaryCta: {
    label: string;
    href: string;
  };
};

export const finalCta: FinalCtaContent = {
  kicker: "Launch Sequence",
  headline: "Ship a motion system that feels deliberate from first frame to final signal.",
  body:
    "KineticCrimson is now structured as a production-ready motion playground: cinematic, technical, responsive, and tuned for real users.",
  primaryCta: {
    label: "Return to Hero",
    href: "#hero",
  },
  secondaryCta: {
    label: "Review Motion System",
    href: "#motion-system",
  },
};
