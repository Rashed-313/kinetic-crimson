export type ScrollStoryPanel = {
  phase: string;
  headline: string;
  body: string;
  signal: string;
};

export const scrollStoryPanels: ScrollStoryPanel[] = [
  {
    phase: "Phase 01",
    headline: "Establish the motion frame",
    body: "The scene opens with restrained depth, giving the viewer a clear starting point before any choreography begins.",
    signal: "Frame lock",
  },
  {
    phase: "Phase 02",
    headline: "Reveal content in sequence",
    body: "Panels enter one layer at a time so technical information feels directed instead of dumped onto the screen.",
    signal: "Staggered read",
  },
  {
    phase: "Phase 03",
    headline: "Shift visual weight with scroll",
    body: "Subtle parallax and opacity changes create movement while preserving readable copy and stable layout.",
    signal: "Depth shift",
  },
  {
    phase: "Phase 04",
    headline: "Exit with controlled energy",
    body: "The section resolves into a clean handoff, preparing the next module without a noisy transition.",
    signal: "Clean handoff",
  },
];
