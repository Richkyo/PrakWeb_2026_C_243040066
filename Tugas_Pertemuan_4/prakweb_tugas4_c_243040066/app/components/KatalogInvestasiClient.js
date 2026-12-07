'use client';

import { useEffect, useState } from 'react';

const SEKTOR_LIST = ['Semua', 'Kuliner & F&B', 'Kriya & Fashion', 'Agribisnis'];

export default function KatalogInvestasiClient() {
  const [daftarUmkm, setDaftarUmkm] = useState([]);
  const [cari, setCari] = useState('');
  const [filterSektor, setFilterSektor] = useState('Semua');
  const [namaUsaha, setNamaUsaha] = useState('');
  const [sektor, setSektor] = useState('Kuliner & F&B');
  const [targetDana, setTargetDana] = useState('');
  const [loading, setLoading] = useState(true);
  const [pesanError, setPesanError] = useState('');

  async function muatUmkm(kata = cari, sek = filterSektor) {
    setLoading(true);
    setPesanError('');
    try {
      const params = new URLSearchParams();
      if (kata.trim()) params.set('cari', kata.trim());
      if (sek !== 'Semua') params.set('sektor', sek);
      const res = await fetch(`/api/umkm?${params.toString()}`);
      if (!res.ok) throw new Error('Gagal memuat daftar proyek investasi UMKM.');
      const json = await res.json();
      setDaftarUmkm(json.data);
    } catch (err) {
      setPesanError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    async function ambilAwal() {
      try {
        const res = await fetch('/api/umkm');
        if (!res.ok) throw new Error('Gagal memuat daftar proyek investasi UMKM.');
        const json = await res.json();
        setDaftarUmkm(json.data);
      } catch (err) {
        setPesanError(err.message);
      } finally {
        setLoading(false);
      }
    }
    ambilAwal();
  }, []);

  async function handleTambah(e) {
    e.preventDefault();
    setPesanError('');
    const res = await fetch('/api/umkm', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        namaUsaha,
        sektor,
        targetDana: Number(targetDana),
      }),
    });
    const json = await res.json();
    if (!res.ok) {
      setPesanError(json.pesan || 'Gagal menambahkan proyek UMKM.');
      return;
    }
    setNamaUsaha('');
    setTargetDana('');
    muatUmkm(cari, filterSektor);
  }

  async function handleTogglePendanaan(item) {
    await fetch(`/api/umkm/${item.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ terbuka: !item.terbuka }),
    });
    muatUmkm(cari, filterSektor);
  }

  async function handleHapus(id) {
    await fetch(`/api/umkm/${id}`, { method: 'DELETE' });
    muatUmkm(cari, filterSektor);
  }

  const totalTerbuka = daftarUmkm.filter((u) => u.terbuka).length;
  const totalTargetDana = daftarUmkm.reduce((acc, u) => acc + Number(u.targetDana || 0), 0);

  return (
    <div className="space-y-8">
      {/* Header & Ringkasan */}
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div className="space-y-1.5">
          <p className="text-[11px] font-semibold tracking-[0.25em] text-amber-400/90 uppercase">
            Private Capital & SME Allocation
          </p>
          <h1 className="text-3xl font-semibold tracking-tight text-white">
            Investasi UMKM
          </h1>
          <p className="text-sm text-zinc-400">
            Kurasi proyek usaha lokal dan kelola status pendanaan secara real-time.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-3">
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 backdrop-blur-sm">
            <div className="text-lg font-semibold text-white">{daftarUmkm.length}</div>
            <div className="text-[10px] tracking-[0.18em] text-zinc-400 uppercase">Proyek</div>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 backdrop-blur-sm">
            <div className="text-lg font-semibold text-emerald-400">{totalTerbuka}</div>
            <div className="text-[10px] tracking-[0.18em] text-zinc-400 uppercase">Terbuka</div>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 backdrop-blur-sm">
            <div className="text-sm font-semibold text-amber-300">
              Rp {(totalTargetDana / 1_000_000).toFixed(0)} jt
            </div>
            <div className="text-[10px] tracking-[0.18em] text-zinc-400 uppercase">Akumulasi</div>
          </div>
        </div>
      </div>

      {/* Form Tambah Proyek */}
      <form
        onSubmit={handleTambah}
        className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur-sm"
      >
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xs font-semibold tracking-[0.18em] text-zinc-300 uppercase">
            Registrasi Proyek Baru
          </h2>
          <span className="text-[11px] text-zinc-500">POST /api/umkm</span>
        </div>

        <div className="grid gap-3 md:grid-cols-4">
          <input
            type="text"
            placeholder="Nama usaha (mis. Roastery Gayo)"
            value={namaUsaha}
            onChange={(e) => setNamaUsaha(e.target.value)}
            className="rounded-xl border border-white/10 bg-black/40 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-amber-400/60 focus:outline-none"
          />
          <select
            value={sektor}
            onChange={(e) => setSektor(e.target.value)}
            className="rounded-xl border border-white/10 bg-black/40 px-3.5 py-2.5 text-sm text-zinc-200 focus:border-amber-400/60 focus:outline-none"
          >
            <option value="Kuliner & F&B" className="bg-zinc-900">Kuliner & F&B</option>
            <option value="Kriya & Fashion" className="bg-zinc-900">Kriya & Fashion</option>
            <option value="Agribisnis" className="bg-zinc-900">Agribisnis</option>
          </select>
          <input
            type="number"
            placeholder="Target dana (Rp)"
            value={targetDana}
            onChange={(e) => setTargetDana(e.target.value)}
            className="rounded-xl border border-white/10 bg-black/40 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-amber-400/60 focus:outline-none"
          />
          <button
            type="submit"
            className="rounded-xl bg-amber-400 px-4 py-2.5 text-xs font-semibold tracking-wider text-zinc-950 uppercase transition hover:bg-amber-300"
          >
            + Tambah Proyek
          </button>
        </div>
      </form>

      {/* Pencarian & Filter Sektor */}
      <div className="flex flex-col justify-between gap-3 md:flex-row md:items-center">
        <div className="flex flex-1 gap-2">
          <input
            type="text"
            placeholder="Cari nama usaha..."
            value={cari}
            onChange={(e) => setCari(e.target.value)}
            className="flex-1 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2 text-sm text-white placeholder:text-zinc-500 focus:border-amber-400/60 focus:outline-none"
          />
          <button
            type="button"
            onClick={() => muatUmkm(cari, filterSektor)}
            className="rounded-xl border border-white/15 bg-white/[0.06] px-4 py-2 text-xs font-semibold tracking-wider text-white uppercase transition hover:bg-white/[0.12]"
          >
            Cari
          </button>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {SEKTOR_LIST.map((sek) => {
            const aktif = filterSektor === sek;
            return (
              <button
                type="button"
                key={sek}
                onClick={() => {
                  setFilterSektor(sek);
                  muatUmkm(cari, sek);
                }}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                  aktif
                    ? 'border border-amber-400/60 bg-amber-400/15 text-amber-300'
                    : 'border border-white/10 bg-white/[0.02] text-zinc-400 hover:border-white/20 hover:text-zinc-200'
                }`}
              >
                {sek}
              </button>
            );
          })}
        </div>
      </div>

      {pesanError && (
        <p className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-300">
          {pesanError}
        </p>
      )}

      {/* Daftar Kartu Proyek */}
      {loading ? (
        <p className="text-sm text-zinc-400">Menyinkronkan data portofolio...</p>
      ) : daftarUmkm.length === 0 ? (
        <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-8 text-center text-sm text-zinc-400">
          Tidak ada proyek UMKM yang sesuai filter.
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {daftarUmkm.map((item) => (
            <article
              key={item.id}
              className="group flex flex-col justify-between gap-5 rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition hover:border-amber-400/35 hover:bg-white/[0.045]"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold tracking-[0.18em] text-zinc-400 uppercase">
                    {item.sektor}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                      item.terbuka
                        ? 'border border-emerald-400/30 bg-emerald-400/10 text-emerald-300'
                        : 'border border-amber-400/30 bg-amber-400/10 text-amber-300'
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        item.terbuka ? 'bg-emerald-400' : 'bg-amber-400'
                      }`}
                    />
                    {item.terbuka ? 'Pendanaan Buka' : 'Terpenuhi'}
                  </span>
                </div>

                <h3 className="text-lg font-semibold text-white">{item.namaUsaha}</h3>

                <div className="pt-1">
                  <div className="text-[10px] tracking-[0.18em] text-zinc-500 uppercase">
                    Target Pendanaan
                  </div>
                  <div className="mt-0.5 text-base font-semibold text-amber-300">
                    Rp {Number(item.targetDana ?? 0).toLocaleString('id-ID')}
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between gap-2 border-t border-white/10 pt-4">
                <button
                  type="button"
                  onClick={() => handleTogglePendanaan(item)}
                  className="rounded-xl border border-white/15 bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-zinc-200 transition hover:border-amber-400/40 hover:text-amber-200"
                >
                  {item.terbuka ? 'Tandai Terpenuhi' : 'Buka Pendanaan'}
                </button>
                <button
                  type="button"
                  onClick={() => handleHapus(item.id)}
                  className="rounded-xl border border-rose-500/20 bg-rose-500/10 px-3.5 py-1.5 text-xs font-medium text-rose-300 transition hover:border-rose-500/40 hover:bg-rose-500/20"
                >
                  Hapus
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}