export type AnimationLibrary = "Motion" | "GSAP" | "Anime.js" | "CSS";

export type MotionTechnique = {
  title: string;
  explanation: string;
  bestUse: string;
  riskIfOverused: string;
  librarySuggestion: AnimationLibrary;
};

export const motionTechniques: MotionTechnique[] = [
  {
    title: "Animated typography",
    explanation: "Letter, word, and line movement that gives text a deliberate reveal rhythm.",
    bestUse: "Hero entrances, section titles, editorial transitions, and high-attention copy.",
    riskIfOverused: "Text becomes harder to read and the page starts feeling restless.",
    librarySuggestion: "Motion",
  },
  {
    title: "Scroll-triggered motion",
    explanation: "Motion sequences tied to viewport progress for cinematic pacing.",
    bestUse: "Story sections, product breakdowns, and guided portfolio case studies.",
    riskIfOverused: "Scrolling can feel heavy or forced, especially on mobile.",
    librarySuggestion: "GSAP",
  },
  {
    title: "Interactive cards",
    explanation: "Subtle depth, glow, and transform responses that make panels feel tactile.",
    bestUse: "Feature grids, project cards, service modules, and technical capability lists.",
    riskIfOverused: "Too much hover movement makes the interface feel noisy.",
    librarySuggestion: "Motion",
  },
  {
    title: "Cursor effects",
    explanation: "Pointer-aware accents that reveal precision without blocking content.",
    bestUse: "Desktop-only hero moments, canvas zones, and high-value interactive surfaces.",
    riskIfOverused: "Custom cursors can hurt usability and distract from navigation.",
    librarySuggestion: "CSS",
  },
  {
    title: "Morphing buttons",
    explanation: "Buttons that shift shape, fill, or icon state to signal intent.",
    bestUse: "Primary CTAs, mode toggles, and compact tool controls.",
    riskIfOverused: "Core actions can lose clarity if every control transforms.",
    librarySuggestion: "Motion",
  },
  {
    title: "Text reveal animations",
    explanation: "Masked copy entrances that feel clean, technical, and controlled.",
    bestUse: "Section intros, stat labels, and short portfolio statements.",
    riskIfOverused: "Large blocks of copy may become slow to scan.",
    librarySuggestion: "GSAP",
  },
  {
    title: "Staggered grid animations",
    explanation: "Sequential card or tile motion that makes information feel organized.",
    bestUse: "Technique grids, project galleries, and metric dashboards.",
    riskIfOverused: "Long staggers delay access to content.",
    librarySuggestion: "Motion",
  },
  {
    title: "SVG path animation",
    explanation: "Stroke-based motion for vectors, diagrams, timelines, and signal lines.",
    bestUse: "Motion maps, connection diagrams, and technical process visuals.",
    riskIfOverused: "Complex paths can look decorative instead of useful.",
    librarySuggestion: "Anime.js",
  },
  {
    title: "Floating particles",
    explanation: "Sparse ambient points that add scale and energy without clutter.",
    bestUse: "Background atmosphere, hero depth, and subtle motion texture.",
    riskIfOverused: "Dense particles quickly become generic and expensive.",
    librarySuggestion: "CSS",
  },
  {
    title: "Cinematic transitions",
    explanation: "Scene changes with controlled opacity, transform, and timing hierarchy.",
    bestUse: "Section handoffs, route transitions, and featured project reveals.",
    riskIfOverused: "Transitions can slow the experience and reduce directness.",
    librarySuggestion: "GSAP",
  },
];
