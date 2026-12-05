import { notFound } from "next/navigation";
import { projects } from "@/lib/data";
import { ProjectDetail } from "@/components/project-detail";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/site/footer";
import { PageMotion } from "@/components/motion/page-motion";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  return {
    title: `${project.title} — Muhammad Daffa Putra Wibowo`,
    description: project.description,
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return notFound();

  return (
    <>
      <Navbar />
      <main className="flex-1">
        <ProjectDetail key={project.slug} project={project} />
      </main>
      <Footer />
      <PageMotion key={project.slug} />
    </>
  );
}
