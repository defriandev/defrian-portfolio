import React, { Suspense } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/sections/Hero";
import { Skills } from "@/components/sections/Skills";
import { About } from "@/components/sections/About";
import { Experience } from "@/components/sections/Experience";
import { Projects } from "@/components/sections/Projects";
import { GitHubActivity } from "@/components/sections/GitHubActivity";
import { Recommendations, ClientWork } from "@/components/sections/OptionalSections";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/layout/Footer";
import { PROJECTS, CERTIFICATES } from "@/data/portfolio";
import {
  getPrimaryProjectImage,
  getAvailableCertificates,
  publicAssetExists,
} from "@/lib/assets";
import { getGitHubActivity } from "@/lib/github";

async function GitHubActivityLoader() {
  const yearsData = await getGitHubActivity("defriandev", [2026, 2025, 2024]);
  if (yearsData.length === 0) return null;
  return <GitHubActivity yearsData={yearsData} />;
}

export default function Home() {
  const primaryImages = Object.fromEntries(
    PROJECTS.map((project) => [project.slug, getPrimaryProjectImage(project)])
  );
  const availableCertificates = getAvailableCertificates(CERTIFICATES);
  const profileImageSrc = [
    "/images/profile.png",
    "/images/profile.jpg",
    "/images/profile.jpeg",
    "/images/profile.webp",
  ].find((path) => publicAssetExists(path));
  const heroAvatarSrc =
    ["/images/hero-avatar.png"].find((path) => publicAssetExists(path)) ??
    profileImageSrc;

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-1)] flex flex-col overflow-x-clip transition-colors duration-300">
      <Navbar />
      <main className="flex-1">
        <Hero profileImageSrc={heroAvatarSrc} />
        <Skills />
        <About profileImageSrc={profileImageSrc} />
        <Experience certificates={availableCertificates} />
        <Projects primaryImages={primaryImages} />
        <Suspense fallback={null}>
          <GitHubActivityLoader />
        </Suspense>
        <ClientWork />
        <Recommendations />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
