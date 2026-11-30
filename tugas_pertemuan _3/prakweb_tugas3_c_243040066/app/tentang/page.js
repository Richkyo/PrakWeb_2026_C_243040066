// app/tentang/page.js
import Link from 'next/link';

export default function TentangPage() {
  return (
    <div className="space-y-8">
      <div className="rounded-3xl border border-slate-800 bg-slate-900/85 p-7 shadow-xl sm:p-9">
        <span className="rounded-full border border-indigo-500/40 bg-indigo-950/80 px-3 py-1 text-xs font-semibold tracking-wider text-indigo-300 uppercase">
          Overview
        </span>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-white">
          Tentang AniKatalog
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
          AniKatalog dirancang sebagai katalog informasi anime bergaya modern
          yang memadukan struktur App Router Next.js 16 dengan antarmuka hitam
          futuristik beraksen cahaya halus untuk kenyamanan membaca sinopsis dan
          detail serial.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="rounded-2xl border border-slate-800 bg-slate-900/85 p-6 shadow-lg">
          <h2 className="text-base font-bold text-white">Kapabilitas Utama</h2>
          <ul className="mt-3 space-y-2.5 text-sm text-slate-300">
            <li className="flex items-center gap-2.5">
              <span className="h-2 w-2 rounded-full bg-cyan-400" />
              Penyaringan koleksi instan berdasarkan genre
            </li>
            <li className="flex items-center gap-2.5">
              <span className="h-2 w-2 rounded-full bg-indigo-400" />
              Rute dinamis per judul dengan metadata lengkap
            </li>
            <li className="flex items-center gap-2.5">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              Interaksi watchlist real-time di sisi klien
            </li>
          </ul>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-900/85 p-6 shadow-lg">
          <h2 className="text-base font-bold text-white">Kurasi & Pembaruan</h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-300">
            Entri katalog disusun terstruktur mencakup studio animasi, tahun
            rilis, jumlah episode, status tayang, serta skor ulasan agar mudah
            ditelusuri kapan saja.
          </p>
        </div>
      </div>

      <div>
        <Link
          href="/anime"
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition hover:brightness-110"
        >
          Buka Katalog Anime →
        </Link>
      </div>
    </div>
  );
}