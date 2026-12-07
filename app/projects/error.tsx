"use client";

export default function Error({
  error,
  retry,
}: {
  error: Error;
  retry: () => void;
}) {
  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold uppercase text-red-500">
        Mission Failed
      </h1>
      <p className="mt-2 text-red-400">{error.message}</p>
      <button
        onClick={() => retry()}
        className="mt-4 cursor-pointer border border-red-500 px-4 py-2 uppercase hover:bg-red-950"
      >
        Try again
      </button>
    </main>
  );
}
