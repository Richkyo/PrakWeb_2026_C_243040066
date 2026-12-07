// app/riset/page.js
import Link from 'next/link';

export default async function HalamanRisetPasar() {
  const res = await fetch('https://dummyjson.com/products?limit=6', {
    cache: 'no-store',
  });

  if (!res.ok) {
    throw new Error('Gagal mengambil data referensi pasar dari DummyJSON.');
  }

  const hasil = await res.json();
  const daftarProduk = hasil.products;

  return (
    <section className="space-y-8">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div className="space-y-1.5">
          <p className="text-[11px] font-semibold tracking-[0.25em] text-amber-400/90 uppercase">
            Market Intelligence Feed
          </p>
          <h1 className="text-3xl font-semibold tracking-tight text-white">
            Riset Komoditas & Produk
          </h1>
          <p className="text-sm text-zinc-400">
            Data acuan produk dari Server Component (`dummyjson.com/products`).
          </p>
        </div>
        <Link
          href="/"
          className="text-xs font-medium tracking-wider text-amber-300 uppercase underline underline-offset-4 hover:text-amber-200"
        >
          Kembali ke Portofolio
        </Link>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {daftarProduk.map((produk) => (
          <article
            key={produk.id}
            className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition hover:border-white/20"
          >
            <div className="flex items-center justify-between text-[11px] font-medium tracking-wider text-zinc-400 uppercase">
              <span>{produk.category}</span>
              <span className="text-amber-300">★ {produk.rating}</span>
            </div>
            <h2 className="mt-2 text-base font-semibold text-white">{produk.title}</h2>
            <p className="mt-2 text-xs text-zinc-400">
              Harga Acuan: <span className="text-zinc-200">${produk.price}</span> · Stok:{' '}
              <span className="text-zinc-200">{produk.stock} unit</span>
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}