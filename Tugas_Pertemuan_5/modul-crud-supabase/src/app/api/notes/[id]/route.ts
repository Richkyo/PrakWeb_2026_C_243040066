import { NextRequest, NextResponse } from "next/server";
import { prisma } from "../../../lib/prisma";

type RouteContext = {
    params: Promise<{ id: string }>;
};

// GET /api/notes/[id] - Ambil 1 note berdasarkan id
export async function GET(_req: NextRequest, context: RouteContext) {
    try {
        const { id } = await context.params;
        const noteId = Number(id);

        if (!Number.isInteger(noteId) || noteId <= 0) {
            return NextResponse.json({ error: "ID tidak valid" }, { status: 400 });
        }

        const note = await prisma.note.findUnique({
            where: { id: noteId },
        });

        if (!note) {
            return NextResponse.json({ error: "Note tidak ditemukan" }, { status: 404 });
        }

        return NextResponse.json(note);
    } catch (error) {
        console.error("GET /api/notes/[id] error:", error);
        return NextResponse.json(
            { error: "Gagal mengambil detail note" },
            { status: 500 }
        );
    }
}

// PATCH /api/notes/[id] - Update note berdasarkan id
export async function PATCH(req: NextRequest, context: RouteContext) {
    try {
        const { id } = await context.params;
        const noteId = Number(id);

        if (!Number.isInteger(noteId) || noteId <= 0) {
            return NextResponse.json({ error: "ID tidak valid" }, { status: 400 });
        }

        const body = await req.json();
        const { title, content } = body;

        const updatedNote = await prisma.note.update({
            where: { id: noteId },
            data: {
                ...(title !== undefined && { title: String(title) }),
                ...(content !== undefined && { content: String(content) }),
            },
        });

        return NextResponse.json(updatedNote);
    } catch (error) {
        console.error("PATCH /api/notes/[id] error:", error);
        return NextResponse.json(
            { error: "Gagal memperbarui note" },
            { status: 500 }
        );
    }
}

// DELETE /api/notes/[id] - Hapus note berdasarkan id
export async function DELETE(_req: NextRequest, context: RouteContext) {
    try {
        const { id } = await context.params;
        const noteId = Number(id);

        if (!Number.isInteger(noteId) || noteId <= 0) {
            return NextResponse.json({ error: "ID tidak valid" }, { status: 400 });
        }

        await prisma.note.delete({
            where: { id: noteId },
        });

        return NextResponse.json({ message: "Note berhasil dihapus" });
    } catch (error) {
        console.error("DELETE /api/notes/[id] error:", error);
        return NextResponse.json(
            { error: "Gagal menghapus note" },
            { status: 500 }
        );
    }
}