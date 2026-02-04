// components/skeletons/MovieDetailsSkeleton.tsx
export default function MovieDetailsSkeleton() {
  return (
    <div className="container mt-40 relative">
      <div className="animate-pulse">
        <div className="flex flex-col md:flex-row gap-8">
          {/* Poster */}
          <div className="shrink-0 mx-auto md:mx-0">
            <div className="w-48 md:w-64 lg:w-72 aspect-2/3 rounded-xl bg-slate-700 shadow-2xl shadow-black/50 ring-1 ring-white/10" />
          </div>

          {/* Movie Info */}
          <div className="flex-1 space-y-4 pt-4 md:pt-8">
            <div className="h-8 md:h-10 bg-slate-700 w-3/4 rounded"></div>
            <div className="flex flex-wrap gap-4">
              <div className="h-6 w-16 bg-slate-600 rounded"></div>
              <div className="h-6 w-16 bg-slate-600 rounded"></div>
              <div className="h-6 w-16 bg-slate-600 rounded"></div>
            </div>
            <div className="flex flex-wrap gap-2">
              <div className="h-4 w-20 bg-slate-600 rounded"></div>
              <div className="h-4 w-20 bg-slate-600 rounded"></div>
              <div className="h-4 w-20 bg-slate-600 rounded"></div>
            </div>
            <div className="h-4 w-full bg-slate-600 rounded"></div>
            <div className="h-4 w-5/6 bg-slate-600 rounded"></div>
            <div className="h-10 w-40 bg-slate-700 rounded mt-4"></div>
          </div>
        </div>

        {/* Cast Section */}
        <section className="mt-16">
          <div className="h-8 w-48 bg-slate-700 rounded mb-6"></div>
          <div className="flex gap-4 overflow-x-auto pb-4 flex-wrap">
            {Array.from({ length: 9 }).map((_, i) => (
              <div key={i} className="shrink-0 w-28 text-center space-y-2">
                <div className="w-24 h-24 mx-auto rounded-full bg-slate-700" />
                <div className="h-4 bg-slate-600 w-20 mx-auto rounded"></div>
                <div className="h-3 bg-slate-600 w-16 mx-auto rounded"></div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
