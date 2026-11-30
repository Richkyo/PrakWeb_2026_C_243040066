// app/anime/layout.js
export default function AnimeLayout({ children }) {
  return (
    <section className="space-y-6">
      <div className="rounded-xl border border-indigo-200 bg-indigo-50 px-5 py-4">
        <p className="text-sm font-semibold text-indigo-950">
          Info Katalog — Skor rating mengacu pada rata-rata ulasan komunitas anime global.
        </p>
        <p className="mt-1 text-xs text-indigo-700">
          Banner ini dirender melalui Nested Layout (app/anime/layout.js) dan
          hanya tampil di halaman katalog serta detail anime.
        </p>
      </div>
      {children}
    </section>
  );
}