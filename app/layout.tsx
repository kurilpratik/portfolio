import type { Metadata } from "next";
import { Inter_Tight } from "next/font/google";
import type { ReactNode } from "react";
import { site } from "@/content/site";
import "./globals.css";

const interTight = Inter_Tight({ subsets: ["latin"], variable: "--font-inter-tight" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.name, template: `%s - ${site.name}` },
  description: site.description,
  openGraph: { siteName: site.name, type: "website", images: ["/me.jpg"] },
};

// Runs before paint so the dark theme does not flash white. A choice saved by the
// toggle in Hero.tsx wins; otherwise the theme follows the system setting, live.
const applyTheme = `(function () {
  var dark = matchMedia("(prefers-color-scheme: dark)");
  function apply() {
    var saved;
    try { saved = localStorage.getItem("theme"); } catch (e) {}
    document.documentElement.dataset.theme = saved || (dark.matches ? "night" : "day");
  }
  apply();
  dark.addEventListener("change", apply);
})()`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={interTight.variable}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: applyTheme }} />
      </head>
      <body data-role="square">{children}</body>
    </html>
  );
}
