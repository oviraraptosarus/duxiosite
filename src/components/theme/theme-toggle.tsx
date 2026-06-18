"use client";

import { MoonStar, SunMedium } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/components/theme/theme-provider";

type ThemeToggleProps = {
  compact?: boolean;
  className?: string;
};

export function ThemeToggle({ compact = false, className }: ThemeToggleProps) {
  const { theme, toggleTheme, mounted } = useTheme();

  const nextTheme = theme === "dark" ? "light" : "dark";
  const icon = theme === "dark" ? <SunMedium size={18} /> : <MoonStar size={18} />;

  return (
    <Button
      type="button"
      variant="secondary"
      size={compact ? "icon" : "icon"}
      onClick={toggleTheme}
      aria-label={`Switch to ${nextTheme} mode`}
      className={className}
      title={`Switch to ${nextTheme} mode`}
      disabled={!mounted}
    >
      {icon}
      <span className="sr-only">{mounted ? `Switch to ${nextTheme} mode` : "Theme toggle"}</span>
    </Button>
  );
}
