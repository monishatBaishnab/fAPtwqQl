export default function MoviesGridSkeleton() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
      {[...Array(12)].map((_, i) => (
        <div key={i} className="space-y-3">
          <div className="aspect-2/3 w-full rounded-xl bg-slate-800/50 animate-pulse" />
          <div className="space-y-2">
            <div className="h-4 w-3/4 bg-slate-800/50 rounded animate-pulse" />
            <div className="h-3 w-1/2 bg-slate-800/50 rounded animate-pulse" />
          </div>
        </div>
      ))}
    </div>
  );
}
