// components/FilterAnime.jsx
'use client';

import { useState } from 'react';
import Link from 'next/link';

const daftarGenre = ['Semua', 'Action', 'Fantasy', 'Sci-Fi', 'Sports', 'Slice of Life'];

export default function FilterAnime({ daftarAnime }) {
  const [genreAktif, setGenreAktif] = useState('Semua');

  const animeTersaring =
    genreAktif === 'Semua'
      ? daftarAnime
      : daftarAnime.filter((anime) => anime.genre === genreAktif);

  return (
    <div className="mt-7">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {daftarGenre.map((genre) => {
            const terpilih = genreAktif === genre;
            return (
              <button
                key={genre}
                type="button"
                onClick={() => setGenreAktif(genre)}
                className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold tracking-wide transition ${
                  terpilih
                    ? 'bg-gradient-to-r from-indigo-500 to-cyan-500 text-white shadow-md shadow-cyan-500/25'
                    : 'border border-slate-700 bg-slate-900/90 text-slate-300 hover:border-cyan-400/60 hover:text-white'
                }`}
              >
                {genre}
              </button>
            );
          })}
        </div>

        <span className="text-xs font-medium text-slate-400">
          Menampilkan <strong className="text-cyan-400">{animeTersaring.length}</strong> judul
        </span>
      </div>

      <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {animeTersaring.map((anime) => (
          <div
            key={anime.id}
            className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/90 shadow-lg transition duration-300 hover:-translate-y-1 hover:border-cyan-400/60 hover:shadow-indigo-500/20"
          >
            <div>
              <div className="relative aspect-video w-full overflow-hidden bg-slate-950">
                <img
                  src={anime.gambar}
                  alt={anime.judul}
                  className="h-full w-full object-cover object-center transition duration-500 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-80" />
                <span
                  className={`absolute top-3 right-3 rounded-full border px-3 py-1 text-[11px] font-semibold backdrop-blur-sm ${
                    anime.status === 'Tamat'
                      ? 'border-emerald-500/50 bg-emerald-950/90 text-emerald-300'
                      : 'border-amber-500/50 bg-amber-950/90 text-amber-300'
                  }`}
                >
                  {anime.status}
                </span>
              </div>

              <div className="p-5 pt-4 pb-0">
                <h2 className="text-lg font-bold tracking-tight text-white transition group-hover:text-cyan-300">
                  {anime.judul}
                </h2>

                <div className="mt-1.5 flex flex-wrap items-center gap-2 text-xs text-slate-400">
                  <span>{anime.studio}</span>
                  <span>•</span>
                  <span>{anime.tahun}</span>
                  <span>•</span>
                  <span className="font-semibold text-amber-400">★ {anime.rating}</span>
                </div>

                <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-slate-300">
                  {anime.sinopsis}
                </p>
              </div>
            </div>

            <div className="m-5 mt-5 flex items-center justify-between border-t border-slate-800 pt-4">
              <span className="rounded-md border border-indigo-500/35 bg-indigo-950/80 px-2.5 py-1 text-xs font-medium text-indigo-300">
                {anime.genre}
              </span>

              <Link
                href={`/anime/${anime.id}`}
                className="inline-flex items-center gap-1 rounded-xl border border-slate-700 bg-slate-800 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:border-cyan-400 hover:bg-indigo-600"
              >
                Detail <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}