// components/Navbar.jsx
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const daftarLink = [
  { href: '/', label: 'Beranda' },
  { href: '/anime', label: 'Katalog Anime' },
  { href: '/tentang', label: 'Tentang' },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-30 border-b border-slate-800 bg-[#05070f]/90 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <Link href="/" className="group flex items-center gap-3">
          <div className="relative h-10 w-10 overflow-hidden rounded-xl border border-cyan-400/50 bg-slate-900 shadow-lg shadow-indigo-500/25 transition duration-300 group-hover:scale-105 group-hover:border-cyan-300">
            <img
              src="/anime/nagi.jpeg"
              alt="Logo AniKatalog"
              className="h-full w-full object-cover object-top"
            />
          </div>

          <div className="flex flex-col leading-none">
            <span className="text-lg font-bold tracking-tight text-white transition group-hover:text-cyan-300">
              AniKatalog
            </span>
            <span className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-cyan-400 uppercase">
              Archive v3.0
            </span>
          </div>
        </Link>

        <ul className="flex items-center gap-1 rounded-full border border-slate-800 bg-slate-900/90 p-1">
          {daftarLink.map((item) => {
            const aktif =
              item.href === '/'
                ? pathname === '/'
                : pathname.startsWith(item.href);

            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
                    aktif
                      ? 'bg-gradient-to-r from-indigo-500 to-cyan-500 text-white shadow-md shadow-indigo-500/30'
                      : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}