import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-stone-950 p-8 font-mono text-stone-200">
      <p className="text-xs uppercase tracking-widest text-amber-400">
        ★ Military Command Center ★
      </p>
      <h1 className="mt-3 text-3xl font-bold uppercase text-lime-400">
        Christian G. Babatuan
      </h1>
      <p className="mt-2 text-sm text-stone-400">BSIT-3, Section 2</p>
      <Link
        href="/projects"
        className="mt-8 border border-lime-700 px-6 py-3 uppercase underline hover:border-lime-400"
      >
        Open Mission Files →
      </Link>
    </main>
  );
}
