"use client";

import { useEffect, useState } from "react";
import JemaatModal from "./JemaatModal";
import JemaatForm, { JemaatFormData } from "./JemaatForm";
import JemaatTableSkeleton from "./JemaatTableSkeleton";

type Jemaat = {
  id: number;
  nama: string;
  wilayah: string;
  status: "Aktif" | "Nonaktif";
};

export default function JemaatTable() {
  const [data, setData] = useState<Jemaat[]>([]);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Jemaat | null>(null);
  const [loading, setLoading] = useState(true);

  async function loadData() {
    setLoading(true);
    const res = await fetch("/api/jemaat");
    const json = await res.json();
    setData(json);
    setLoading(false);
  }

  useEffect(() => {
    loadData();
  }, []);

  async function handleAdd(form: JemaatFormData) {
    await fetch("/api/jemaat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    setOpen(false);
    loadData();
  }

  async function handleEdit(form: JemaatFormData) {
    if (!editing) return;

    await fetch("/api/jemaat", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: editing.id,
        ...form,
      }),
    });

    setEditing(null);
    setOpen(false);
    loadData();
  }

  async function handleDelete(id: number) {
    if (!confirm("Hapus data jemaat ini?")) return;

    await fetch(`/api/jemaat?id=${id}`, {
      method: "DELETE",
    });

    loadData();
  }

  if (loading) {
  return <JemaatTableSkeleton />;
    }

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-gray-800">
          Daftar Jemaat
        </h3>
        <button
          onClick={() => {
            setEditing(null);
            setOpen(true);
          }}
          className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm"
        >
          + Tambah
        </button>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-3 text-left">Nama</th>
              <th className="px-4 py-3 text-left">Wilayah</th>
              <th className="px-4 py-3 text-left">Status</th>
              <th className="px-4 py-3 text-left">Aksi</th>
            </tr>
          </thead>

          <tbody>
            {data.map((j) => (
              <tr key={j.id} className="border-t">
                <td className="px-4 py-3">{j.nama}</td>
                <td className="px-4 py-3">{j.wilayah}</td>
                <td className="px-4 py-3">{j.status}</td>
                <td className="px-4 py-3 flex gap-3">
                  <button
                    onClick={() => {
                      setEditing(j);
                      setOpen(true);
                    }}
                    className="text-indigo-600 text-sm"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(j.id)}
                    className="text-red-600 text-sm"
                  >
                    Hapus
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      <JemaatModal
        open={open}
        title={editing ? "Edit Jemaat" : "Tambah Jemaat"}
        onClose={() => setOpen(false)}
      >
        <JemaatForm
          initialData={
            editing
              ? {
                  nama: editing.nama,
                  wilayah: editing.wilayah,
                  status: editing.status,
                }
              : undefined
          }
          onSubmit={editing ? handleEdit : handleAdd}
        />
      </JemaatModal>
    </div>
  );
}
