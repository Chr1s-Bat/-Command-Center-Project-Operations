import Link from "next/link";

export default function NotFound() {
  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold uppercase text-amber-400">
        Target Not Found
      </h1>
      <p className="mt-2">
        No project matches those coordinates. It is not in our mission files.
      </p>
      <Link href="/" className="mt-4 inline-block underline">
        ← Return to home base
      </Link>
    </main>
  );
}
