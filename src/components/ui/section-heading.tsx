import { ReactNode } from "react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/cn";

type SectionHeadingProps = {
  kicker: string;
  title: string;
  description: string;
  align?: "left" | "center";
  size?: "hero" | "section";
  children?: ReactNode;
};

export function SectionHeading({
  kicker,
  title,
  description,
  align = "left",
  size = "section",
  children,
}: SectionHeadingProps) {
  const isHero = size === "hero";
  const HeadingTag = isHero ? "h1" : "h2";

  return (
    <div className={cn("max-w-4xl", align === "center" && "mx-auto text-center")}>
      <Badge className={align === "center" ? "mx-auto" : undefined}>{kicker}</Badge>
      <HeadingTag
        className={cn(
          "mt-5 max-w-3xl text-balance font-black text-bone-50",
          isHero ? "max-w-[11ch] text-display-xl" : "text-section",
          align === "center" && "mx-auto",
        )}
      >
        {title}
      </HeadingTag>
      <p className={cn("mt-6 max-w-2xl text-lead text-bone-300", align === "center" && "mx-auto")}>
        {description}
      </p>
      {children ? <div className="mt-8">{children}</div> : null}
    </div>
  );
}
