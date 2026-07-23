"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navigation } from "@/lib/navigation";

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside
      className="
        hidden
        lg:flex
        w-64
        h-screen
        bg-slate-900
        border-r
        border-slate-800
        flex-col
        overflow-y-auto
        shrink-0
      "
    >
      {/* Header */}
      <div className="border-b border-slate-800 px-6 py-6">
        <h1 className="text-2xl font-bold text-white">
          Gudang
        </h1>

        <p className="mt-1 text-sm text-slate-400">
          Sistem manajemen
        </p>
      </div>

      {/* Navigation */}
      <div className="flex-1 px-4 py-6">

        <p className="mb-3 text-xs uppercase tracking-wider text-slate-500">
          Navigasi
        </p>

        <nav className="space-y-2">

          {navigation.map((item) => {

            const active = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`
                  flex
                  items-center
                  gap-3
                  rounded-lg
                  px-4
                  py-3
                  transition-colors

                  ${
                    active
                      ? "bg-blue-600/20 border-l-4 border-blue-500 text-white"
                      : "text-slate-300 hover:bg-slate-800 hover:text-white"
                  }
                `}
              >
                {item.icon && (
                  <span>{item.icon}</span>
                )}

                <span className="font-medium">
                  {item.label}
                </span>

              </Link>
            );

          })}

        </nav>

      </div>

      {/* Footer */}
      <div className="border-t border-slate-800 px-6 py-4">

        <p className="text-sm text-slate-400">
          Manajemen Gudang
        </p>

        <p className="mt-1 text-xs text-slate-500">
          Version 1.0.0
        </p>

      </div>

    </aside>
  );
}