"use client";

import { motion } from "framer-motion";

export default function StatCard({
  title,
  value,
  subtitle,
  color,
}: {
  title: string;
  value: string;
  subtitle: string;
  color: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.25 }}
      whileHover={{ y: -4 }}
      className="bg-white rounded-xl shadow-sm p-5 transition"
    >
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-500">{title}</p>
        <div
          className={`w-10 h-10 rounded-lg flex items-center justify-center text-white font-bold ${color}`}
        >
          {title.charAt(0)}
        </div>
      </div>

      <p className="mt-3 text-3xl font-bold text-gray-800">
        {value}
      </p>
      <p className="text-xs text-gray-400 mt-1">
        {subtitle}
      </p>
    </motion.div>
  );
}
