import type { ReactNode } from "react";
import { useInView } from "@/hooks/useInView";
import { cn } from "@/lib/cn";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "section" | "li" | "article" | "span";
};

/** 轻量入场动画：进入视口后淡入上移，不使用复杂视差/3D 效果 */
export function Reveal({
  children,
  className,
  delay = 0,
  as: Tag = "div",
}: RevealProps) {
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <Tag
      ref={ref as never}
      style={{ transitionDelay: inView ? `${delay}ms` : "0ms" }}
      className={cn("reveal", inView && "reveal-visible", className)}
    >
      {children}
    </Tag>
  );
}
