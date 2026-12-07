export default function ProjectsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-stone-950 font-mono text-stone-200">
      <header className="border-b-2 border-lime-700 bg-lime-950 px-8 py-3">
        <h2 className="text-sm font-bold uppercase tracking-widest text-lime-400">
          ★ Command Center | Project Operations
        </h2>
        <p className="text-xs text-stone-400">
          Officer in charge: Christian G. Babatuan, BSIT-3 Section 2
        </p>
      </header>
      {children}
    </div>
  );
}
