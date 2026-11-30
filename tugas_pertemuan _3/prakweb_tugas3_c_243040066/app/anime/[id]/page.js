// app/anime/[id]/page.js
import { Suspense } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { daftarAnime } from '@/data/anime';
import TombolWatchlist from '@/components/TombolWatchlist';

export function generateStaticParams() {
  return daftarAnime.map((anime) => ({ id: anime.id }));
}

async function KontenDetailAnime({ params }) {
  const { id } = await params;
  const anime = daftarAnime.find((item) => item.id === id);

  if (!anime) {
    notFound();
  }

  return (
    <article className="overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/90 shadow-2xl">
      <div className="grid gap-7 p-6 md:grid-cols-[300px_1fr] md:p-8">
        <div className="relative overflow-hidden rounded-2xl border border-slate-700/80 bg-slate-950 shadow-xl shadow-indigo-950/40">
          <img
            src={anime.gambar}
            alt={anime.judul}
            className="h-64 w-full object-cover object-center md:h-full md:min-h-[300px]"
          />
        </div>

        <div className="flex flex-col justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-indigo-500/40 bg-indigo-950 px-3 py-1 text-xs font-semibold text-indigo-300">
                {anime.genre}
              </span>
              <span
                className={`rounded-full border px-3 py-1 text-xs font-semibold ${
                  anime.status === 'Tamat'
                    ? 'border-emerald-500/40 bg-emerald-950 text-emerald-300'
                    : 'border-amber-500/40 bg-amber-950 text-amber-300'
                }`}
              >
                {anime.status}
              </span>
              <span className="rounded-full border border-amber-500/35 bg-amber-950/80 px-3 py-1 text-xs font-semibold text-amber-300">
                ★ {anime.rating}
              </span>
            </div>

            <h1 className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              {anime.judul}
            </h1>

            <p className="mt-1.5 text-sm text-slate-300">
              Studio <strong className="font-semibold text-white">{anime.studio}</strong>{' '}
              · Rilis {anime.tahun} · {anime.episode} Episode
            </p>

            <p className="mt-5 border-t border-slate-800 pt-5 text-sm leading-relaxed text-slate-200 sm:text-base">
              {anime.sinopsis}
            </p>
          </div>

          <div className="mt-6 border-t border-slate-800 pt-6">
            <TombolWatchlist judulAnime={anime.judul} />
          </div>
        </div>
      </div>
    </article>
  );
}

function SkeletonDetailAnime() {
  return (
    <div className="overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/80 p-6 md:p-8">
      <div className="grid gap-7 md:grid-cols-[300px_1fr]">
        <div className="h-64 animate-pulse rounded-2xl bg-slate-800 md:h-[300px]" />
        <div className="space-y-4">
          <div className="h-6 w-32 animate-pulse rounded-full bg-slate-800" />
          <div className="h-9 w-3/4 animate-pulse rounded-xl bg-slate-800" />
          <div className="h-4 w-1/2 animate-pulse rounded bg-slate-800" />
          <div className="h-24 w-full animate-pulse rounded-xl bg-slate-800" />
        </div>
      </div>
    </div>
  );
}

export default function DetailAnimePage({ params }) {
  return (
    <div className="space-y-6">
      <Link
        href="/anime"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-cyan-400 transition hover:text-cyan-300"
      >
        ← Kembali ke Katalog Anime
      </Link>

      <Suspense fallback={<SkeletonDetailAnime />}>
        <KontenDetailAnime params={params} />
      </Suspense>
    </div>
  );
}