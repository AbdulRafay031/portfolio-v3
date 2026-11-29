import type { Metadata } from "next";
import { Bricolage_Grotesque, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import "./inner-pages.css";
import "./case-study.css";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteNav } from "@/components/layout/site-nav";
import { CvDownloadProvider } from "@/components/providers/cv-download-provider";
import { LenisProvider } from "@/components/providers/lenis-provider";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { CustomCursor } from "@/components/ui/custom-cursor";

const bricolage = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-bricolage", display: "swap" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://portfolio-v3-sage-delta.vercel.app"),
  title: "Abdul Rafay — Odoo Consultant, Full-stack & AI Developer",
  description: "Odoo Techno-Functional Consultant at TechHub, full-stack developer and AI solutions builder based in Karachi.",
  openGraph: { type: "website", title: "Abdul Rafay — Odoo Consultant, Full-stack & AI Developer", images: ["/og-image.svg"] },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${bricolage.variable} ${jetbrains.variable}`}>
      <body>
        <ThemeProvider>
          <LenisProvider>
            <CvDownloadProvider>
              <a className="skip-link" href="#main-content">Skip to content</a>
              <SiteNav />
              <main id="main-content">{children}</main>
              <SiteFooter />
              <CustomCursor />
            </CvDownloadProvider>
          </LenisProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
