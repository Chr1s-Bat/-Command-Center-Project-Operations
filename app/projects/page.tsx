import { projects } from "@/lib/projects";
import Link from "next/link";

export const metadata = {
  title: "Projects | Command Center",
};

export default function ProjectsPage() {
  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold uppercase text-lime-400">
        Mission Files
      </h1>
      <p className="mt-1 text-sm text-stone-400">Select an operation to open.</p>
      <ul className="mt-4 max-w-xl space-y-3">
        {projects.map((p) => (
          <li key={p.slug}>
            <Link
              href={`/projects/${p.slug}`}
              className="block border border-lime-800 bg-stone-900 p-4 underline hover:border-lime-400"
            >
              {p.name}
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
