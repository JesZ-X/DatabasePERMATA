"use client";

import { useEffect, useState } from "react";
import StatCard from "../components/dashboard/Statcard";
import StatCardSkeleton from "../components/dashboard/StatCardSkeleton";

export default function Home() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-gray-800">
          Dashboard
        </h2>
        <p className="text-sm text-gray-500">
          Ringkasan data gereja
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {loading ? (
          <>
            <StatCardSkeleton />
            <StatCardSkeleton />
            <StatCardSkeleton />
            <StatCardSkeleton />
          </>
        ) : (
          <>
            <StatCard title="Jemaat" value="128" subtitle="Total" color="bg-indigo-500" />
            <StatCard title="Kegiatan" value="6" subtitle="Bulan ini" color="bg-emerald-500" />
            <StatCard title="Pelayanan" value="12" subtitle="Aktif" color="bg-amber-500" />
            <StatCard title="Admin" value="3" subtitle="Pengelola" color="bg-rose-500" />
          </>
        )}
      </div>
    </div>
  );
}
