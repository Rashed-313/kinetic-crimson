declare module "animejs" {
  type AnimeTarget = string | Element | NodeListOf<Element> | Element[];

  type AnimeParams = {
    targets?: AnimeTarget;
    autoplay?: boolean;
    easing?: string;
    duration?: number;
    delay?: number | ((el: Element, index: number) => number);
    opacity?: unknown;
    scale?: unknown;
    translateX?: unknown;
    strokeDashoffset?: unknown;
    [key: string]: unknown;
  };

  type Timeline = {
    add(params: AnimeParams, offset?: string | number): Timeline;
    pause(): void;
  };

  type Anime = {
    (params: AnimeParams): unknown;
    timeline(params?: AnimeParams): Timeline;
    remove(targets: AnimeTarget): void;
    set(targets: AnimeTarget, params: AnimeParams): void;
    setDashoffset(el: Element): number;
    stagger(value: number): (el: Element, index: number) => number;
  };

  const anime: Anime;
  export default anime;
}
