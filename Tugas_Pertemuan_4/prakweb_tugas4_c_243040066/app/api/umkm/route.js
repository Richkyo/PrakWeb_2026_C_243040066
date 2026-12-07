import { NextResponse } from 'next/server';
import { getSemuaUmkm } from '@/lib/umkmStore';

// GET /api/umkm, /api/umkm?cari=kopi, atau /api/umkm?sektor=Agribisnis
export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const kataKunci = (searchParams.get('cari') || '').trim().toLowerCase();
  const sektor = (searchParams.get('sektor') || '').trim();

  let hasil = getSemuaUmkm();

  if (kataKunci) {
    hasil = hasil.filter((item) => item.namaUsaha.toLowerCase().includes(kataKunci));
  }

  if (sektor && sektor !== 'Semua') {
    hasil = hasil.filter((item) => item.sektor.toLowerCase() === sektor.toLowerCase());
  }

  return NextResponse.json({ total: hasil.length, data: hasil }, { status: 200 });
}

// POST /api/umkm untuk menambah proyek investasi UMKM baru
export async function POST(request) {
  try {
    const body = await request.json();
    const namaUsaha = (body.namaUsaha || '').trim();
    const sektor = (body.sektor || 'Kuliner & F&B').trim();
    const targetDana = Number(body.targetDana);

    if (!namaUsaha || !targetDana || targetDana <= 0) {
      return NextResponse.json(
        { pesan: 'Nama usaha dan target dana lebih dari 0 wajib diisi.' },
        { status: 400 }
      );
    }

    const daftarUmkm = getSemuaUmkm();
    const idBaru = daftarUmkm.length > 0 ? Math.max(...daftarUmkm.map((u) => u.id)) + 1 : 1;
    const proyekBaru = {
      id: idBaru,
      namaUsaha,
      sektor,
      targetDana,
      terbuka: true,
    };

    daftarUmkm.push(proyekBaru);

    return NextResponse.json(
      { pesan: 'Proyek investasi UMKM berhasil ditambahkan.', data: proyekBaru },
      { status: 201 }
    );
  } catch {
    return NextResponse.json({ pesan: 'Format JSON tidak valid.' }, { status: 400 });
  }
}