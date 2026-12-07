// app/riset/error.js
'use client';

export default function ErrorRiset({ error, reset }) {
  return (
    <div className="rounded-2xl border border-rose-500/30 bg-rose-500/10 p-7 text-center">
      <h2 className="text-lg font-semibold text-rose-200">Gagal Memuat Riset Pasar</h2>
      <p className="mt-1.5 text-sm text-rose-300/90">{error.message}</p>
      <button
        type="button"
        onClick={() => reset()}
        className="mt-5 rounded-xl bg-rose-500 px-4 py-2 text-xs font-semibold tracking-wider text-white uppercase transition hover:bg-rose-400"
      >
        Coba Muat Ulang
      </button>
    </div>
  );
}