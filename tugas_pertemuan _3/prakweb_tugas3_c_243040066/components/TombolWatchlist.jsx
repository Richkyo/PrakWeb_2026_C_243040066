// components/TombolWatchlist.jsx
'use client';

import { useState } from 'react';

export default function TombolWatchlist({ judulAnime }) {
  const [tersimpan, setTersimpan] = useState(false);
  const [jumlahPeminat, setJumlahPeminat] = useState(142);

  function handleKlik() {
    if (tersimpan) {
      setTersimpan(false);
      setJumlahPeminat((prev) => prev - 1);
    } else {
      setTersimpan(true);
      setJumlahPeminat((prev) => prev + 1);
    }
  }

  return (
    <div className="flex flex-wrap items-center justify-between gap-4">
      <button
        type="button"
        onClick={handleKlik}
        className={`cursor-pointer rounded-xl px-5 py-3 text-sm font-semibold transition ${
          tersimpan
            ? 'border border-emerald-400/50 bg-emerald-950 text-emerald-300 shadow-md shadow-emerald-500/20 hover:bg-emerald-900'
            : 'bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-500 text-white shadow-lg shadow-indigo-500/30 hover:brightness-110'
        }`}
      >
        {tersimpan ? '✓ Tersimpan di Watchlist' : '+ Tambah ke Watchlist'}
      </button>

      <div className="rounded-xl border border-slate-800 bg-slate-950 px-4 py-2.5 text-sm text-slate-300">
        <span className="font-bold text-cyan-400">{jumlahPeminat}</span> pengguna menyimpan{' '}
        <strong className="font-semibold text-white">{judulAnime}</strong>
      </div>
    </div>
  );
}