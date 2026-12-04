import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/sections/Hero";
import { Highlights } from "@/components/sections/Highlights";
import { About } from "@/components/sections/About";
import { Skills } from "@/components/sections/Skills";
import { Projects } from "@/components/sections/Projects";
import { Experience } from "@/components/sections/Experience";
import { Recommendations, ClientWork } from "@/components/sections/OptionalSections";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/layout/Footer";
import { PROJECTS, CERTIFICATES } from "@/data/portfolio";
import {
  getPrimaryProjectImage,
  getAvailableCertificates,
  publicAssetExists,
} from "@/lib/assets";

export default function Home() {
  const primaryImages = Object.fromEntries(
    PROJECTS.map((project) => [project.slug, getPrimaryProjectImage(project)])
  );
  const availableCertificates = getAvailableCertificates(CERTIFICATES);
  const profileImageSrc = [
    "/images/profile.jpg",
    "/images/profile.jpeg",
    "/images/profile.png",
    "/images/profile.webp",
  ].find((path) => publicAssetExists(path));

  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col overflow-x-clip">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Highlights />
        <About profileImageSrc={profileImageSrc} />
        <Skills />
        <Projects primaryImages={primaryImages} />
        <Experience certificates={availableCertificates} />
        <ClientWork />
        <Recommendations />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
