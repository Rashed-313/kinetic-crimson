import { ReactNode } from "react";
import { cn } from "@/lib/cn";

type ContainerProps = {
  children: ReactNode;
  className?: string;
  as?: "div" | "section";
  id?: string;
};

export function Container({ children, className, as: Component = "div", id }: ContainerProps) {
  return (
    <Component id={id} className={cn("container", className)}>
      {children}
    </Component>
  );
}
