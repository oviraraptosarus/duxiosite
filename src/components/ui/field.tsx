import * as React from "react";
import { cn } from "@/lib/cn";

const fieldBase =
  "focus-visible-ring w-full rounded-2xl border border-[var(--line)] bg-[var(--input-bg)] px-4 py-3 text-sm text-[var(--ink)] shadow-[0_10px_30px_rgba(15,23,42,0.04),inset_0_1px_0_rgba(255,255,255,0.85)] outline-none backdrop-blur-xl transition placeholder:text-[var(--ink-faint)] hover:bg-[var(--input-bg-hover)] focus:border-[var(--signal)] focus:bg-[var(--input-bg-hover)]";

export const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className, ...props }, ref) => <input ref={ref} className={cn(fieldBase, className)} {...props} />,
);
Input.displayName = "Input";

export const Textarea = React.forwardRef<HTMLTextAreaElement, React.TextareaHTMLAttributes<HTMLTextAreaElement>>(
  ({ className, ...props }, ref) => (
    <textarea ref={ref} className={cn(fieldBase, "min-h-28 resize-y", className)} {...props} />
  ),
);
Textarea.displayName = "Textarea";

export const Select = React.forwardRef<HTMLSelectElement, React.SelectHTMLAttributes<HTMLSelectElement>>(
  ({ className, children, ...props }, ref) => (
    <select ref={ref} className={cn(fieldBase, "appearance-none", className)} {...props}>
      {children}
    </select>
  ),
);
Select.displayName = "Select";

export function Label({ className, ...props }: React.LabelHTMLAttributes<HTMLLabelElement>) {
  return (
    <label
      className={cn("mono mb-2 block text-[0.68rem] uppercase tracking-[0.18em] text-[var(--ink-subtle)]", className)}
      {...props}
    />
  );
}
