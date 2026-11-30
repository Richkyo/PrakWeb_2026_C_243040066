// app/page.js
import Link from 'next/link';
import { daftarAnime } from '@/data/anime';

export default function HomePage() {
  const animePilihan = daftarAnime.slice(0, 3);

  return (
    <div className="space-y-12">
      <section className="relative overflow-hidden rounded-3xl border border-slate-800 bg-gradient-to-br from-slate-900 via-[#0c1224] to-indigo-950/70 p-8 shadow-2xl sm:p-10">
        <div className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-cyan-500/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-indigo-500/20 blur-3xl" />

        <div className="relative">
          <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/35 bg-cyan-950/80 px-3.5 py-1 text-xs font-semibold tracking-wider text-cyan-300 uppercase">
            <span className="h-2 w-2 rounded-full bg-cyan-400" />
            Curated Anime Database
          </span>

          <h1 className="mt-5 max-w-2xl text-3xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
            Eksplorasi Dunia Anime dengan{' '}
            <span className="bg-gradient-to-r from-indigo-400 via-violet-300 to-cyan-300 bg-clip-text text-transparent">
              Presisi & Gaya.
            </span>
          </h1>

          <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
            Temukan serial anime unggulan lintas genre, telusuri detail studio
            produksi, jumlah episode, serta rating komunitas dalam antarmuka
            gelap futuristik yang tajam dan responsif.
          </p>

          <div className="mt-7 flex flex-wrap gap-3.5">
            <Link
              href="/anime"
              className="rounded-xl bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/30 transition hover:brightness-110"
            >
              Jelajahi Katalog
            </Link>
            <Link
              href="/tentang"
              className="rounded-xl border border-slate-700 bg-slate-900/90 px-6 py-3 text-sm font-semibold text-slate-200 transition hover:border-cyan-400/60 hover:bg-slate-800 hover:text-white"
            >
              Tentang Platform
            </Link>
          </div>
        </div>
      </section>

      <section>
        <div className="mb-5 flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] text-cyan-400 uppercase">
              Spotlight
            </p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight text-white">
              Anime Pilihan
            </h2>
          </div>

          <Link
            href="/anime"
            className="rounded-full border border-slate-700 bg-slate-900 px-4 py-2 text-xs font-semibold text-slate-200 transition hover:border-cyan-400 hover:text-cyan-300"
          >
            Semua Koleksi →
          </Link>
        </div>

        <div className="grid gap-5 sm:grid-cols-3">
          {animePilihan.map((anime) => (
            <Link
              key={anime.id}
              href={`/anime/${anime.id}`}
              className="group overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/90 shadow-lg transition duration-300 hover:-translate-y-1 hover:border-cyan-400/60 hover:shadow-indigo-500/20"
            >
              <div className="relative aspect-video w-full overflow-hidden bg-slate-950">
                <img
                  src={anime.gambar}
                  alt={anime.judul}
                  className="h-full w-full object-cover object-center transition duration-500 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-80" />
                <span className="absolute top-3 right-3 rounded-full border border-slate-700/80 bg-slate-950/85 px-2.5 py-1 text-xs font-semibold text-amber-400 backdrop-blur-sm">
                  ★ {anime.rating}
                </span>
              </div>

              <div className="p-5 pt-4">
                <h3 className="text-base font-bold text-white transition group-hover:text-cyan-300">
                  {anime.judul}
                </h3>

                <p className="mt-1 text-xs text-slate-400">{anime.studio}</p>

                <span className="mt-4 inline-block rounded-full border border-indigo-500/35 bg-indigo-950/80 px-3 py-1 text-xs font-medium text-indigo-300">
                  {anime.genre}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}