import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, projects } from "@/lib/projects";

export const instant = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export default async function ProjectPage({
  params,
}: PageProps<"/projects/[slug]">) {
  const { slug } = await params;

  // DEMO ONLY: 2-second delay so the loading screen can be seen
  await new Promise((resolve) => setTimeout(resolve, 2000));

  // DEMO ONLY: /projects/broken triggers the error screen
  if (slug === "broken") {
    throw new Error("Transmission lost. This mission file failed to load.");
  }

  const project = getProject(slug);

  if (!project) {
    notFound();
  }

  return (
    <main className="p-8">
      <p className="text-xs uppercase tracking-widest text-amber-400">
        Mission File
      </p>
      <h1 className="mt-1 text-2xl font-bold uppercase text-lime-400">
        {project.name}
      </h1>
      <p className="mt-2 max-w-xl">{project.description}</p>
      <Link href="/projects" className="mt-4 inline-block underline">
        ← Back to projects
      </Link>
    </main>
  );
}
