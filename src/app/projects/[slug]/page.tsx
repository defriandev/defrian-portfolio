import { Metadata } from "next";
import { notFound } from "next/navigation";
import { PROJECTS, getProjectBySlug } from "@/data/portfolio";
import { getAvailableScreenshots } from "@/lib/assets";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ProjectDetailView } from "@/components/sections/ProjectDetailView";

interface ProjectPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return PROJECTS.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project Not Found | Defrian.dev",
    };
  }

  return {
    title: `${project.title} | Case Study — Defrian.dev`,
    description: project.description,
    openGraph: {
      title: `${project.title} — Defrian Bagus Dewanta Putra`,
      description: project.description,
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} | Case Study — Defrian.dev`,
      description: project.description,
    },
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const availableScreenshots = getAvailableScreenshots(project);

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-1)] flex flex-col">
      <Navbar />
      <main className="flex-1 pt-28 pb-20 md:pt-36 md:pb-28">
        <ProjectDetailView
          project={project}
          availableScreenshots={availableScreenshots}
        />
      </main>
      <Footer />
    </div>
  );
}
