import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
} from "react";
import { cn } from "@/lib/cn";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "inverse";
export type ButtonSize = "sm" | "md" | "lg";

const base =
  "inline-flex select-none items-center justify-center gap-2 rounded-xl font-medium transition-all duration-200 " +
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40 focus-visible:ring-offset-2 " +
  "disabled:cursor-not-allowed disabled:opacity-60";

const sizeMap: Record<ButtonSize, string> = {
  sm: "h-10 px-4 text-sm",
  md: "h-12 px-5 text-[15px]",
  lg: "h-[52px] px-7 text-base",
};

const variantMap: Record<ButtonVariant, string> = {
  primary:
    "bg-brand text-white shadow-[0_10px_24px_-12px_rgba(37,99,235,0.9)] hover:bg-brand-dark active:translate-y-px",
  secondary:
    "bg-white text-ink border border-line hover:border-brand/50 hover:text-brand-dark hover:bg-brand-light/60",
  ghost: "bg-transparent text-ink-body hover:bg-brand-light hover:text-brand-dark",
  inverse: "bg-white text-brand-dark hover:bg-brand-light",
};

type SharedProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children?: ReactNode;
};

export function buttonClass({
  variant = "primary",
  size = "md",
  className,
}: SharedProps = {}) {
  return cn(base, sizeMap[size], variantMap[variant], className);
}

export function Button({
  variant,
  size,
  className,
  ...props
}: SharedProps & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      className={buttonClass({ variant, size, className })}
      {...props}
    />
  );
}

export function ButtonLink({
  variant,
  size,
  className,
  ...props
}: SharedProps & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a className={buttonClass({ variant, size, className })} {...props} />
  );
}
