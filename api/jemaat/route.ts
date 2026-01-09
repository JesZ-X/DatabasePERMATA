import { NextResponse } from "next/server";

type Jemaat = {
  id: number;
  nama: string;
  wilayah: string;
  status: "Aktif" | "Nonaktif";
};

// Simpan data sementara (in-memory)
let jemaatData: Jemaat[] = [
  { id: 1, nama: "Andreas", wilayah: "Jakarta", status: "Aktif" },
  { id: 2, nama: "Maria", wilayah: "Bekasi", status: "Aktif" },
  { id: 3, nama: "Yohanes", wilayah: "Depok", status: "Nonaktif" },
];

// GET /api/jemaat
export async function GET() {
  return NextResponse.json(jemaatData);
}

// POST /api/jemaat
export async function POST(req: Request) {
  const body = await req.json();

  const newJemaat: Jemaat = {
    id: Date.now(),
    ...body,
  };

  jemaatData.push(newJemaat);

  return NextResponse.json(newJemaat);
}

// PUT /api/jemaat
export async function PUT(req: Request) {
  const body = await req.json();

  jemaatData = jemaatData.map((j) =>
    j.id === body.id ? body : j
  );

  return NextResponse.json(body);
}

// DELETE /api/jemaat?id=123
export async function DELETE(req: Request) {
  const { searchParams } = new URL(req.url);
  const id = Number(searchParams.get("id"));

  jemaatData = jemaatData.filter((j) => j.id !== id);

  return NextResponse.json({ success: true });
}
