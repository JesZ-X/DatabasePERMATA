"use client";

import { motion } from "framer-motion";

export default function Tooltip({
  label,
}: {
  label: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -4 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0 }}
      className="absolute left-14 top-1/2 -translate-y-1/2
        bg-gray-800 text-white text-xs px-3 py-1 rounded-md
        whitespace-nowrap shadow-lg z-50"
    >
      {label}
    </motion.div>
  );
}
