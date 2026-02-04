export default function MoviesSkeleton() {
  return (
    <div className="container relative py-4">
      <div className="flex items-center justify-between mb-4 px-4">
        <div className="h-8 w-48 bg-slate-800/50 rounded animate-pulse" />
        <div className="h-4 w-20 bg-slate-800/50 rounded animate-pulse" />
      </div>

      <div className="flex gap-4 overflow-x-hidden pb-4 px-4">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="shrink-0 w-[160px] md:w-[180px]">
            <div className="aspect-2/3 w-full rounded-xl bg-slate-800/50 animate-pulse" />
            <div className="mt-2 space-y-2">
              <div className="h-4 w-3/4 bg-slate-800/50 rounded animate-pulse" />
              <div className="h-3 w-1/2 bg-slate-800/50 rounded animate-pulse" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
