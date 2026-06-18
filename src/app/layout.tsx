import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import Script from "next/script";
import { InteractiveBackground } from "@/components/background/interactive-background";
import { ExitIntentWidget } from "@/components/conversion/exit-intent-widget";
import { ThemeProvider } from "@/components/theme/theme-provider";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://duxio.ai"),
  title: {
    default: "Duxio | Revenue Infrastructure for Fast-Moving Businesses",
    template: "%s | Duxio",
  },
  description:
    "Duxio designs and builds revenue infrastructure that catches demand, qualifies leads, books calls, and compounds follow-up.",
  keywords: [
    "revenue systems",
    "lead automation",
    "CRM automation",
    "AI automation agency",
    "booking automation",
    "conversion infrastructure",
  ],
  openGraph: {
    title: "Duxio | Revenue Infrastructure for Fast-Moving Businesses",
    description:
      "A premium revenue systems experience for businesses losing money in the gaps between attention and action.",
    url: "https://duxio.ai",
    siteName: "Duxio",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f5f7fb" },
    { media: "(prefers-color-scheme: dark)", color: "#0b0f16" },
  ],
  colorScheme: "light dark",
  width: "device-width",
  initialScale: 1,
};

const themeScript = `
(function () {
  try {
    var stored = window.localStorage.getItem("duxio-theme");
    var theme = stored === "dark" || stored === "light"
      ? stored
      : (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
  } catch (error) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <Script id="duxio-theme-init" strategy="beforeInteractive">
          {themeScript}
        </Script>
      </head>
      <body>
        <ThemeProvider>
          <InteractiveBackground />
          {children}
          <ExitIntentWidget />
        </ThemeProvider>
      </body>
    </html>
  );
}
