export type StatItem = {
  value: string;
  label: string;
  description: string;
};

export const stats: StatItem[] = [
  {
    value: "95+",
    label: "Motion quality target",
    description: "Interactions should feel precise, smooth, and visually intentional.",
  },
  {
    value: "60fps",
    label: "Performance baseline",
    description: "Core motion should favor transform and opacity for reliable rendering.",
  },
  {
    value: "3x",
    label: "Mobile restraint check",
    description: "Every effect is reviewed for touch, spacing, and small-screen clarity.",
  },
  {
    value: "0",
    label: "Generic template energy",
    description: "The visual system stays cinematic, technical, and unmistakably crimson.",
  },
];
