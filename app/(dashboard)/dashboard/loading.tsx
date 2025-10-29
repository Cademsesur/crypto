export default function DashboardLoading() {
  return (
    <div className="mx-auto w-full max-w-7xl animate-pulse">
      <div className="mb-6 h-6 w-64 rounded bg-zinc-200" />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="h-28 rounded-xl border border-zinc-200 bg-white p-4"
          >
            <div className="h-4 w-40 rounded bg-zinc-200" />
            <div className="mt-3 h-3 w-56 rounded bg-zinc-200" />
            <div className="mt-2 h-3 w-32 rounded bg-zinc-200" />
          </div>
        ))}
      </div>
    </div>
  );
}


