// app/anime/page.js
import { daftarAnime } from '@/data/anime';
import FilterAnime from '@/components/FilterAnime';

export default function KatalogAnimePage() {
  return (
    <div>
      <p className="text-xs font-semibold tracking-[0.18em] text-cyan-300/80 uppercase">
        Collection Index
      </p>
      <h1 className="mt-1 text-3xl font-bold tracking-tight text-white">
        Katalog Anime
      </h1>
      <p className="mt-1.5 text-sm text-slate-400">
        Pilih filter genre untuk menyaring daftar atau buka detail untuk membaca sinopsis lengkap.
      </p>
      <FilterAnime daftarAnime={daftarAnime} />
    </div>
  );
}