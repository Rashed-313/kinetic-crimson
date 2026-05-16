export type VectorPulseContent = {
  kicker: string;
  title: string;
  description: string;
  replayLabel: string;
  specs: string[];
};

export const vectorPulseContent: VectorPulseContent = {
  kicker: "Vector Pulse",
  title: "Anime.js turns signal paths into controlled kinetic energy.",
  description:
    "A lightweight SVG engine demo: strokes draw in sequence, nodes pulse with restraint, and crimson energy moves through the path like a technical signal.",
  replayLabel: "Replay Pulse",
  specs: ["SVG stroke drawing", "Node pulse timing", "Short Anime.js timeline", "Reduced-motion fallback"],
};
