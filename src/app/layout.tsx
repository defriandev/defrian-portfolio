import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { SITE_URL } from "@/lib/site";
import { CONTACT_INFO } from "@/data/portfolio";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { LanguageProvider } from "@/context/LanguageContext";
import { ThemeProvider } from "@/context/ThemeContext";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  themeColor: "#0F1016",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Defrian Bagus Dewanta Putra | Frontend Developer",
  description:
    "Personal portfolio of Defrian Bagus Dewanta Putra, a Frontend Developer and Informatics student open for internship.",
  authors: [{ name: "Defrian Bagus Dewanta Putra" }],
  creator: "Defrian Bagus Dewanta Putra",
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    title: "Defrian Bagus Dewanta Putra | Frontend Developer",
    description:
      "Frontend Developer and Informatics student building web applications with React, Next.js, and TypeScript. Open for Internship.",
    siteName: "Defrian.dev Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Defrian Bagus Dewanta Putra | Frontend Developer",
    description:
      "Frontend Developer and Informatics student building web applications with React, Next.js, and TypeScript. Open for Internship.",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Defrian Bagus Dewanta Putra",
    jobTitle: "Frontend Developer",
    url: SITE_URL,
    sameAs: [CONTACT_INFO.githubUrl, CONTACT_INFO.linkedinUrl],
  };

  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="min-h-screen flex flex-col bg-[var(--bg-primary)] text-[var(--text-1)] antialiased selection:bg-[#F5A623]/25 selection:text-[var(--accent-text)]">
        <noscript>
          <style>{`.motion-reveal { opacity: 1 !important; transform: none !important; }`}</style>
        </noscript>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <ThemeProvider>
          <LanguageProvider>
            <MotionProvider>{children}</MotionProvider>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
