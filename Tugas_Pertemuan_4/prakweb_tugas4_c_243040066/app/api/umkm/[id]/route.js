import { NextResponse } from 'next/server';
import { getSemuaUmkm, setSemuaUmkm } from '@/lib/umkmStore';

// GET /api/umkm/:id
export async function GET(request, { params }) {
  const { id } = await params;
  const item = getSemuaUmkm().find((u) => u.id === Number(id));

  if (!item) {
    return NextResponse.json(
      { pesan: `Proyek UMKM dengan ID ${id} tidak ditemukan.` },
      { status: 404 }
    );
  }

  return NextResponse.json({ data: item }, { status: 200 });
}

// PATCH /api/umkm/:id
export async function PATCH(request, { params }) {
  const { id } = await params;
  const item = getSemuaUmkm().find((u) => u.id === Number(id));

  if (!item) {
    return NextResponse.json(
      { pesan: `Proyek UMKM dengan ID ${id} tidak ditemukan.` },
      { status: 404 }
    );
  }

  try {
    const body = await request.json();
    if (typeof body.terbuka === 'boolean') item.terbuka = body.terbuka;
    if (typeof body.targetDana === 'number' && body.targetDana > 0) {
      item.targetDana = body.targetDana;
    }

    return NextResponse.json(
      { pesan: 'Data proyek UMKM berhasil diperbarui.', data: item },
      { status: 200 }
    );
  } catch {
    return NextResponse.json({ pesan: 'Format JSON tidak valid.' }, { status: 400 });
  }
}

// DELETE /api/umkm/:id
export async function DELETE(request, { params }) {
  const { id } = await params;
  const daftarUmkm = getSemuaUmkm();
  const ada = daftarUmkm.some((u) => u.id === Number(id));

  if (!ada) {
    return NextResponse.json(
      { pesan: `Proyek UMKM dengan ID ${id} tidak ditemukan.` },
      { status: 404 }
    );
  }

  setSemuaUmkm(daftarUmkm.filter((u) => u.id !== Number(id)));

  return NextResponse.json(
    { pesan: `Proyek UMKM dengan ID ${id} berhasil dihapus.` },
    { status: 200 }
  );
}