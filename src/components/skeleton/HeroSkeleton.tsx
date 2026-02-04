const HeroSkeleton = () => {
  return (
    <div className="relative h-[70vh] min-h-[500px] overflow-hidden bg-slate-900">
      <div className="absolute inset-0 bg-slate-800 animate-pulse" />

      {/* Gradient Overlays */}
      <div className="absolute inset-0 bg-linear-to-r from-slate-900 via-slate-900/80 to-transparent" />
      <div className="absolute inset-0 bg-linear-to-t from-slate-900 via-transparent to-slate-900/50" />

      {/* Content */}
      <div className="relative z-10 h-full container flex items-end pb-16">
        <div className="max-w-2xl space-y-4 w-full">
          <div className="flex items-center gap-3">
            <div className="w-20 h-6 bg-slate-800 rounded-full animate-pulse" />
            <div className="w-16 h-6 bg-slate-800 rounded-full animate-pulse" />
            <div className="w-12 h-6 bg-slate-800 rounded-full animate-pulse" />
          </div>

          <div className="w-3/4 h-12 md:h-16 bg-slate-800 rounded-lg animate-pulse" />

          <div className="space-y-2">
            <div className="w-full h-4 bg-slate-800 rounded animate-pulse" />
            <div className="w-full h-4 bg-slate-800 rounded animate-pulse" />
            <div className="w-2/3 h-4 bg-slate-800 rounded animate-pulse" />
          </div>

          <div className="pt-4">
            <div className="w-32 h-12 bg-slate-800 rounded-lg animate-pulse" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSkeleton;
