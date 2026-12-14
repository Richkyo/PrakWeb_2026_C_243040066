"use client";

import { useEffect, useState, FormEvent } from "react";

const CATEGORIES = ["Kuliah", "Pribadi", "Umum"] as const;

interface Note {
  id: number;
  title: string;
  content: string;
  category: string;
  createdAt?: string;
}

export default function NotesPage() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState<string>("Umum");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  async function loadNotes() {
    setFetching(true);
    setErrorMsg(null);
    try {
      const res = await fetch("/api/notes", { cache: "no-store" });
      if (!res.ok) throw new Error("Gagal memuat daftar catatan");
      const data = await res.json();
      setNotes(Array.isArray(data) ? data : []);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Terjadi kesalahan");
    } finally {
      setFetching(false);
    }
  }

  useEffect(() => {
    loadNotes();
  }, []);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!title.trim() || !content.trim()) {
      setErrorMsg("Judul dan isi catatan wajib diisi.");
      return;
    }

    setLoading(true);
    setErrorMsg(null);

    try {
      const url = editingId ? `/api/notes/${editingId}` : "/api/notes";
      const method = editingId ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: title.trim(),
          content: content.trim(),
          category,
        }),
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.error || "Gagal menyimpan catatan");
      }

      setTitle("");
      setContent("");
      setCategory("Umum");
      setEditingId(null);
      await loadNotes();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Terjadi kesalahan");
    } finally {
      setLoading(false);
    }
  }

  function startEdit(note: Note) {
    setEditingId(note.id);
    setTitle(note.title);
    setContent(note.content);
    setCategory(note.category || "Umum");
    setErrorMsg(null);
  }

  function cancelEdit() {
    setEditingId(null);
    setTitle("");
    setContent("");
    setCategory("Umum");
    setErrorMsg(null);
  }

  async function handleDelete(id: number) {
    setErrorMsg(null);
    try {
      const res = await fetch(`/api/notes/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Gagal menghapus catatan");
      if (editingId === id) cancelEdit();
      await loadNotes();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Terjadi kesalahan");
    }
  }

  return (
    <main className="mx-auto max-w-2xl px-4 py-10">
      <h1 className="mb-6 text-2xl font-bold">CRUD Notes (Next.js + Prisma + Supabase)</h1>

      {errorMsg && (
        <div className="mb-4 rounded border border-red-400 bg-red-50 p-3 text-sm text-red-700">
          {errorMsg}
        </div>
      )}

      <form onSubmit={handleSubmit} className="mb-8 space-y-3 rounded border p-4">
        <h2 className="text-lg font-semibold">
          {editingId ? `Edit Catatan #${editingId}` : "Tambah Catatan Baru"}
        </h2>

        <div>
          <input
            type="text"
            placeholder="Judul catatan"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full rounded border px-3 py-2 text-sm"
          />
        </div>

        <div>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full rounded border px-3 py-2 text-sm"
          >
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div>
          <textarea
            placeholder="Isi catatan..."
            rows={3}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="w-full rounded border px-3 py-2 text-sm"
          />
        </div>

        <div className="flex gap-2">
          <button
            type="submit"
            disabled={loading}
            className="rounded bg-blue-600 px-4 py-2 text-sm font-medium text-white disabled:opacity-50"
          >
            {loading ? "Menyimpan..." : editingId ? "Simpan Perubahan" : "Tambah"}
          </button>

          {editingId && (
            <button
              type="button"
              onClick={cancelEdit}
              className="rounded border px-4 py-2 text-sm font-medium"
            >
              Batal
            </button>
          )}
        </div>
      </form>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold">Daftar Catatan</h2>

        {fetching ? (
          <p className="text-sm text-gray-500">Memuat data...</p>
        ) : notes.length === 0 ? (
          <p className="text-sm text-gray-500">Belum ada catatan.</p>
        ) : (
          notes.map((note) => (
            <div
              key={note.id}
              className="flex items-start justify-between gap-4 rounded border p-4"
            >
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold">{note.title}</h3>
                  <span className="rounded bg-gray-100 px-2 py-0.5 text-xs font-medium text-gray-700">
                    {note.category || "Umum"}
                  </span>
                </div>
                <p className="mt-1 text-sm whitespace-pre-line">{note.content}</p>
              </div>

              <div className="flex shrink-0 gap-2">
                <button
                  type="button"
                  onClick={() => startEdit(note)}
                  className="rounded border px-3 py-1 text-xs font-medium"
                >
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(note.id)}
                  className="rounded border border-red-300 px-3 py-1 text-xs font-medium text-red-600"
                >
                  Hapus
                </button>
              </div>
            </div>
          ))
        )}
      </section>
    </main>
  );
}