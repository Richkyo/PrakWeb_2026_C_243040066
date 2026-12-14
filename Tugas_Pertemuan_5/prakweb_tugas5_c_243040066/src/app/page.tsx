import {
  createLabItem,
  deleteLabItem,
  getLabItems,
  toggleItemAvailability,
  updateItemQuantity,
} from './actions'

export const instant = false

type PageProps = {
  searchParams: Promise<{ q?: string }>
}

export default async function HomePage({ searchParams }: PageProps) {
  const params = await searchParams
  const keyword = params.q ?? ''
  const items = await getLabItems(keyword)

  const totalItems = items.length
  const totalStock = items.reduce((acc, item) => acc + item.quantity, 0)
  const availableCount = items.filter((item) => item.isAvailable).length

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 py-10 px-4">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header */}
        <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-slate-800 pb-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-emerald-400">
              Praktikum Web • Tugas 3
            </p>
            <h1 className="text-3xl font-bold tracking-tight text-white mt-1">
              Inventaris Barang Lab
            </h1>
            <p className="text-sm text-slate-400 mt-1">
              Manajemen stok peralatan dan komponen laboratorium berbasis Next.js & Prisma.
            </p>
          </div>
          <div className="text-xs text-slate-400 bg-slate-900 border border-slate-800 rounded-lg px-3.5 py-2.5">
            <p className="font-medium text-slate-200">Rizky Putra Prayoga</p>
            <p>243040066 • Kelas C</p>
          </div>
        </header>

        {/* Ringkasan Statistik */}
        <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-4">
            <p className="text-xs text-slate-400">Jenis Barang</p>
            <p className="text-2xl font-bold text-white mt-1">{totalItems}</p>
          </div>
          <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-4">
            <p className="text-xs text-slate-400">Total Unit Stok</p>
            <p className="text-2xl font-bold text-emerald-400 mt-1">{totalStock}</p>
          </div>
          <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-4">
            <p className="text-xs text-slate-400">Status Tersedia</p>
            <p className="text-2xl font-bold text-sky-400 mt-1">{availableCount}</p>
          </div>
        </section>

        {/* Form Tambah Barang */}
        <section className="bg-slate-900 border border-slate-800 rounded-xl p-6">
          <h2 className="text-base font-semibold text-white mb-4">Tambah Barang Baru</h2>
          <form action={createLabItem} className="grid grid-cols-1 sm:grid-cols-12 gap-3">
            <input
              type="text"
              name="name"
              required
              placeholder="Nama barang (contoh: Kabel LAN Cat6, Mikrotik RB941)"
              className="sm:col-span-7 bg-slate-950 border border-slate-700 rounded-lg px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-emerald-500"
            />
            <input
              type="number"
              name="quantity"
              min={0}
              defaultValue={1}
              required
              placeholder="Jumlah"
              className="sm:col-span-2 bg-slate-950 border border-slate-700 rounded-lg px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-500"
            />
            <button
              type="submit"
              className="sm:col-span-3 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold text-sm rounded-lg px-4 py-2.5 transition cursor-pointer"
            >
              + Tambah Barang
            </button>
          </form>
        </section>

        {/* Filter Pencarian */}
        <section className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
          <form method="GET" className="flex flex-1 gap-2">
            <input
              type="text"
              name="q"
              defaultValue={keyword}
              placeholder="Cari nama barang di lab..."
              className="flex-1 bg-slate-900 border border-slate-800 rounded-lg px-3.5 py-2 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-sky-500"
            />
            <button
              type="submit"
              className="bg-slate-800 hover:bg-slate-700 text-slate-200 text-sm font-medium px-4 py-2 rounded-lg transition cursor-pointer"
            >
              Cari
            </button>
            {keyword && (
              <a
                href="/"
                className="bg-slate-900 border border-slate-800 hover:bg-slate-800 text-slate-400 text-sm px-3.5 py-2 rounded-lg transition flex items-center"
              >
                Reset
              </a>
            )}
          </form>
        </section>

        {/* Tabel Daftar Inventaris */}
        <section className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
          {items.length === 0 ? (
            <div className="p-10 text-center text-sm text-slate-400">
              {keyword
                ? `Tidak ada barang yang cocok dengan kata kunci "${keyword}".`
                : 'Belum ada data barang di inventaris lab. Silakan tambahkan barang di atas.'}
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-800 bg-slate-950/60 text-xs uppercase tracking-wider text-slate-400">
                    <th className="py-3.5 px-4">Nama Barang</th>
                    <th className="py-3.5 px-4 text-center">Stok</th>
                    <th className="py-3.5 px-4 text-center">Status</th>
                    <th className="py-3.5 px-4 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800 text-sm">
                  {items.map((item) => {
                    const decrementAction = updateItemQuantity.bind(null, item.id, -1)
                    const incrementAction = updateItemQuantity.bind(null, item.id, 1)
                    const toggleAction = toggleItemAvailability.bind(
                      null,
                      item.id,
                      item.isAvailable
                    )
                    const deleteAction = deleteLabItem.bind(null, item.id)

                    return (
                      <tr key={item.id} className="hover:bg-slate-800/40 transition">
                        <td className="py-3.5 px-4 font-medium text-white">{item.name}</td>
                        <td className="py-3.5 px-4">
                          <div className="flex items-center justify-center gap-2">
                            <form action={decrementAction}>
                              <button
                                type="submit"
                                disabled={item.quantity === 0}
                                className="w-7 h-7 rounded-md bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-slate-200 font-bold cursor-pointer"
                              >
                                -
                              </button>
                            </form>
                            <span className="w-10 text-center font-semibold text-slate-100">
                              {item.quantity}
                            </span>
                            <form action={incrementAction}>
                              <button
                                type="submit"
                                className="w-7 h-7 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold cursor-pointer"
                              >
                                +
                              </button>
                            </form>
                          </div>
                        </td>
                        <td className="py-3.5 px-4 text-center">
                          <form action={toggleAction}>
                            <button
                              type="submit"
                              title="Klik untuk ubah status"
                              className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium cursor-pointer transition ${
                                item.isAvailable
                                  ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 hover:bg-emerald-500/25'
                                  : 'bg-rose-500/15 text-rose-400 border border-rose-500/30 hover:bg-rose-500/25'
                              }`}
                            >
                              {item.isAvailable ? 'Tersedia' : 'Habis / Dipinjam'}
                            </button>
                          </form>
                        </td>
                        <td className="py-3.5 px-4 text-right">
                          <form action={deleteAction}>
                            <button
                              type="submit"
                              className="text-xs font-medium text-rose-400 hover:text-rose-300 bg-rose-500/10 hover:bg-rose-500/20 px-3 py-1.5 rounded-lg transition cursor-pointer"
                            >
                              Hapus
                            </button>
                          </form>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </main>
  )
}