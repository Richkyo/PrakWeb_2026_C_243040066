const dataAwal = [
  {
    id: 1,
    namaUsaha: 'Roastery Kopi Gayo Lestari',
    sektor: 'Kuliner & F&B',
    targetDana: 75000000,
    terbuka: true,
  },
  {
    id: 2,
    namaUsaha: 'Tenun & Kriya Lurik Mandiri',
    sektor: 'Kriya & Fashion',
    targetDana: 50000000,
    terbuka: true,
  },
  {
    id: 3,
    namaUsaha: 'Budidaya Lele Bioflok Nusantara',
    sektor: 'Agribisnis',
    targetDana: 120000000,
    terbuka: false,
  },
];

if (!globalThis.daftarUmkmStore) {
  globalThis.daftarUmkmStore = [...dataAwal];
}

export function getSemuaUmkm() {
  return globalThis.daftarUmkmStore;
}

export function setSemuaUmkm(daftarBaru) {
  globalThis.daftarUmkmStore = daftarBaru;
}