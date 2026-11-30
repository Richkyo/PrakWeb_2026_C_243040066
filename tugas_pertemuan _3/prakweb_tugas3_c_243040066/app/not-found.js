// app/not-found.js
import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl rounded-3xl border border-slate-800 bg-slate-900/90 p-10 text-center shadow-2xl">
      <p className="bg-gradient-to-r from-indigo-400 via-violet-300 to-cyan-300 bg-clip-text text-5xl font-extrabold tracking-tight text-transparent">
        404
      </p>
      <h1 className="mt-3 text-xl font-bold text-white">
        Halaman atau Anime Tidak Ditemukan
      </h1>
      <p className="mt-2 text-sm leading-relaxed text-slate-300">
        Alamat URL yang kamu akses tidak tersedia atau judul anime yang dicari
        belum terdaftar di dalam katalog.
      </p>
      <Link
        href="/anime"
        className="mt-7 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition hover:brightness-110"
      >
        Kembali ke Katalog Anime
      </Link>
    </div>
  );
}