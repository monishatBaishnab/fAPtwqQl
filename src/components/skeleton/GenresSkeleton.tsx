const GenresSkeleton = () => {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
      {Array.from({ length: 18 }).map((_, i) => (
        <div
          key={i}
          className="h-24 md:h-28 rounded-xl bg-slate-800 animate-pulse relative overflow-hidden"
        >
          <div className="absolute inset-0 flex flex-col items-center justify-center p-4">
            <div className="w-10 h-10 bg-slate-700 rounded-full mb-2" />
            <div className="w-16 h-4 bg-slate-700 rounded" />
          </div>
        </div>
      ))}
    </div>
  );
};

export default GenresSkeleton;
