"use client";

import { useState, useEffect } from "react";

export type JemaatFormData = {
  nama: string;
  wilayah: string;
  status: "Aktif" | "Nonaktif";
};

type Props = {
  initialData?: JemaatFormData;
  onSubmit: (data: JemaatFormData) => void;
};

export default function JemaatForm({
  initialData,
  onSubmit,
}: Props) {
  const [form, setForm] = useState<JemaatFormData>({
    nama: "",
    wilayah: "",
    status: "Aktif",
  });

  useEffect(() => {
    if (initialData) {
      setForm(initialData);
    }
  }, [initialData]);

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    onSubmit(form);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm text-gray-600 mb-1">
          Nama
        </label>
        <input
          name="nama"
          value={form.nama}
          onChange={handleChange}
          required
          className="w-full border rounded-lg px-3 py-2 text-sm"
        />
      </div>

      <div>
        <label className="block text-sm text-gray-600 mb-1">
          Wilayah
        </label>
        <input
          name="wilayah"
          value={form.wilayah}
          onChange={handleChange}
          required
          className="w-full border rounded-lg px-3 py-2 text-sm"
        />
      </div>

      <div>
        <label className="block text-sm text-gray-600 mb-1">
          Status
        </label>
        <select
          name="status"
          value={form.status}
          onChange={handleChange}
          className="w-full border rounded-lg px-3 py-2 text-sm"
        >
          <option value="Aktif">Aktif</option>
          <option value="Nonaktif">Nonaktif</option>
        </select>
      </div>

      <div className="flex justify-end gap-2">
        <button
          type="submit"
          className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm"
        >
          Simpan
        </button>
      </div>
    </form>
  );
}
