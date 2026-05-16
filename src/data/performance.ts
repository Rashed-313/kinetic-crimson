export type PerformanceConcept = {
  title: string;
  explanation: string;
  whyItMatters: string;
  implementationNote: string;
};

export const performanceConcepts: PerformanceConcept[] = [
  {
    title: "Transform instead of width/height animation",
    explanation: "Use translate, scale, and rotate for movement instead of layout-changing properties.",
    whyItMatters: "Transforms avoid repeated layout recalculation and keep motion smoother.",
    implementationNote: "Prefer Tailwind transform utilities, Motion transforms, and GSAP x/y/scale values.",
  },
  {
    title: "GPU-friendly motion",
    explanation: "Keep animated layers simple and lean on opacity or transform where possible.",
    whyItMatters: "The browser can composite these changes efficiently on modern devices.",
    implementationNote: "Use will-change sparingly on active animated elements, then remove it when possible.",
  },
  {
    title: "Lazy loading",
    explanation: "Delay non-critical media, heavy modules, and advanced effects until they are needed.",
    whyItMatters: "The first screen stays fast and the motion system does not block initial rendering.",
    implementationNote: "Use dynamic imports for heavier animation modules and load media with intent.",
  },
  {
    title: "Reduced motion support",
    explanation: "Respect users who prefer less motion while preserving visual quality.",
    whyItMatters: "Premium interaction should stay comfortable and accessible.",
    implementationNote: "Use CSS media queries and animation guards before starting timeline-heavy effects.",
  },
  {
    title: "Animation timing hierarchy",
    explanation: "Define which motions are primary, secondary, and ambient.",
    whyItMatters: "A clear timing system makes the page feel directed instead of randomly animated.",
    implementationNote: "Reserve longer durations for scene changes and keep micro-interactions quick.",
  },
  {
    title: "Mobile optimization",
    explanation: "Simplify movement, reduce hover dependencies, and protect touch performance.",
    whyItMatters: "The same identity should feel sharp on smaller screens without draining the device.",
    implementationNote: "Use fewer simultaneous effects on mobile and test section spacing early.",
  },
];
