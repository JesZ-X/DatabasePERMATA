"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { useSidebar } from "./SidebarContext";
import Tooltip from "../ui/ToolTip";

import {
  HomeIcon,
  UsersIcon,
  CalendarDaysIcon,
  Cog6ToothIcon,
} from "@heroicons/react/24/outline";

const menu = [
  { label: "Dashboard", href: "/", icon: HomeIcon },
  { label: "Jemaat", href: "/jemaat", icon: UsersIcon },
  { label: "Kegiatan", href: "/kegiatan", icon: CalendarDaysIcon },
  { label: "Pengaturan", href: "/pengaturan", icon: Cog6ToothIcon },
];

export default function Sidebar() {
  const pathname = usePathname();
  const { collapsed, toggle } = useSidebar();

  return (
    <motion.aside
      animate={{ width: collapsed ? 80 : 256 }}
      transition={{ duration: 0.25, ease: "easeInOut" }}
      className="bg-gray-900 text-white flex flex-col overflow-hidden"
    >
      {/* Header / Logo */}
      <div className="h-16 flex items-center justify-between px-4 border-b border-gray-800">
        {!collapsed && (
          <span className="font-bold text-lg tracking-wide">
            Web Gereja
          </span>
        )}

        <button
          onClick={toggle}
          className="text-gray-400 hover:text-white transition"
          aria-label="Toggle Sidebar"
        >
          ☰
        </button>
      </div>

      {/* Menu */}
      <nav className="flex-1 p-3 space-y-1 text-sm">
        {menu.map((item) => {
          const active = pathname === item.href;
          const Icon = item.icon;

          return (
            <div key={item.href} className="relative group">
              <Link
                href={item.href}
                className={`flex items-center gap-3 px-3 py-2 rounded-md transition
                  ${
                    active
                      ? "bg-gray-800 text-white"
                      : "text-gray-300 hover:bg-gray-800 hover:text-white"
                  }
                `}
              >
                {/* Icon */}
                <Icon className="w-5 h-5 flex-shrink-0" />

                {/* Label (only when expanded) */}
                {!collapsed && (
                  <motion.span
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.2 }}
                    className="whitespace-nowrap"
                  >
                    {item.label}
                  </motion.span>
                )}
              </Link>

              {/* Tooltip (only when collapsed) */}
              {collapsed && (
                <div className="hidden group-hover:block">
                  <Tooltip label={item.label} />
                </div>
              )}
            </div>
          );
        })}
      </nav>
    </motion.aside>
  );
}
