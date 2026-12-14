import { NextRequest, NextResponse } from "next/server";
import { prisma } from "../../lib/prisma";

// GET /api/notes - Ambil semua note
export async function GET() {
    try {
        const notes = await prisma.note.findMany({
            orderBy: { createdAt: "desc" },
        });
        return NextResponse.json(notes);
    } catch (error) {
        console.error("GET /api/notes error:", error);
        return NextResponse.json(
            { error: "Gagal mengambil data notes" },
            { status: 500 }
        );
    }
}

// POST /api/notes - Tambah note baru
export async function POST(req: NextRequest) {
    try {
        const body = await req.json();
        const { title, content } = body;

        if (!title || !content) {
            return NextResponse.json(
                { error: "Field title dan content wajib diisi" },
                { status: 400 }
            );
        }

        const newNote = await prisma.note.create({
            data: {
                title: String(title),
                content: String(content),
            },
        });

        return NextResponse.json(newNote, { status: 201 });
    } catch (error) {
        console.error("POST /api/notes error:", error);
        return NextResponse.json(
            { error: "Gagal membuat note baru" },
            { status: 500 }
        );
    }
}