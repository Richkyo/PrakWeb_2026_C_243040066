// app/riset/loading.js
export default function LoadingRiset() {
  return (
    <div className="space-y-6">
      <p className="text-xs font-medium tracking-[0.2em] text-amber-400 uppercase animate-pulse">
        Memuat data riset pasar...
      </p>
      <div className="grid gap-4 md:grid-cols-2">
        {[1, 2, 3, 4].map((n) => (
          <div
            key={n}
            className="h-32 rounded-2xl border border-white/10 bg-white/[0.03] animate-pulse"
          />
        ))}
      </div>
    </div>
  );
}