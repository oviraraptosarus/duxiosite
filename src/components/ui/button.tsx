import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/cn";

const buttonVariants = cva(
  "focus-visible-ring group relative isolate inline-flex items-center justify-center gap-2 overflow-hidden whitespace-nowrap rounded-full text-sm font-medium tracking-[-0.01em] transition duration-300 ease-out will-change-transform disabled:pointer-events-none disabled:opacity-50 hover:-translate-y-0.5 active:translate-y-0 backdrop-blur-2xl backdrop-saturate-150 liquid-button",
  {
    variants: {
      variant: {
        primary:
          "border border-[var(--button-glass-border)] bg-[linear-gradient(180deg,var(--button-glass-bg),var(--button-glass-bg-2))] text-[var(--ink)] shadow-[var(--button-glass-shadow)] hover:border-[var(--button-glass-border-hover)] hover:bg-[linear-gradient(180deg,var(--button-glass-bg-hover),var(--button-glass-bg-2-hover))] hover:shadow-[var(--button-glass-shadow-hover)]",
        secondary:
          "border border-[var(--button-glass-border)] bg-[linear-gradient(180deg,var(--button-glass-bg-secondary),var(--button-glass-bg-secondary-2))] text-[var(--ink)] shadow-[var(--button-glass-shadow-secondary)] hover:border-[var(--button-glass-border-hover)] hover:bg-[linear-gradient(180deg,var(--button-glass-bg-secondary-hover),var(--button-glass-bg-secondary-2-hover))] hover:shadow-[var(--button-glass-shadow-hover)]",
        ghost:
          "border border-[var(--button-glass-border)] bg-[linear-gradient(180deg,var(--button-glass-bg-ghost),var(--button-glass-bg-ghost-2))] text-[var(--ink-muted)] shadow-[var(--button-glass-shadow-ghost)] hover:border-[var(--button-glass-border-hover)] hover:bg-[linear-gradient(180deg,var(--button-glass-bg-ghost-hover),var(--button-glass-bg-ghost-2-hover))] hover:text-[var(--ink)] hover:shadow-[var(--button-glass-shadow-hover)]",
        copper:
          "border border-[rgba(201,123,69,0.26)] bg-[linear-gradient(180deg,rgba(201,123,69,0.22),rgba(201,123,69,0.08))] text-[var(--ink)] shadow-[0_12px_30px_rgba(201,123,69,0.16),inset_0_1px_0_rgba(255,255,255,0.2)] hover:border-[rgba(201,123,69,0.42)] hover:bg-[linear-gradient(180deg,rgba(201,123,69,0.28),rgba(201,123,69,0.12))] hover:shadow-[0_18px_42px_rgba(201,123,69,0.22),inset_0_1px_0_rgba(255,255,255,0.28)]",
      },
      size: {
        sm: "h-10 px-4",
        md: "h-12 px-5",
        lg: "h-14 px-7",
        icon: "size-11",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return <Comp ref={ref} className={cn(buttonVariants({ variant, size, className }))} {...props} />;
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
