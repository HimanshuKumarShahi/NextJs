export default function Loading() {
  return (
    <main className="min-h-screen bg-slate-950 px-4 py-16 text-white">
      <div className="mx-auto max-w-3xl animate-pulse space-y-8">
        <div className="space-y-3 text-center">
          <div className="mx-auto h-8 w-56 rounded-lg bg-slate-800" />
          <div className="mx-auto h-4 w-72 max-w-full rounded bg-slate-800" />
        </div>

        <div className="h-12 w-full rounded-xl bg-slate-800" />

        <div className="space-y-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <div
              key={i}
              className="flex items-center gap-4 rounded-xl border border-slate-800 bg-slate-900 p-4"
            >
              <div className="h-12 w-12 rounded-full bg-slate-800" />
              <div className="flex-1 space-y-2">
                <div className="h-4 w-32 rounded bg-slate-800" />
                <div className="h-3 w-48 max-w-full rounded bg-slate-800" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
