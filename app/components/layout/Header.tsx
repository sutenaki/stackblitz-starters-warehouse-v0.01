"use client";

import { usePathname } from "next/navigation";
import { navigation } from "@/lib/navigation";

type HeaderProps = {
  onMenuClick: () => void;
};

export default function Header({
  onMenuClick,
}: HeaderProps) {
  const pathname = usePathname();

  const page =
    navigation.find((item) => item.href === pathname)?.label ??
    "Warehouse Management System";

  return (
    <header
      className="
      sticky
      top-0
      z-30
      h-16
      border-b
      border-slate-800
      bg-slate-900
      px-6
      flex
      items-center
      justify-between
      "
    >
      <div className="flex items-center gap-4">

        {/* Mobile Menu Button */}
        <button
          onClick={onMenuClick}
          className="
          lg:hidden
          rounded-lg
          p-2
          hover:bg-slate-800
          "
        >
          ☰
        </button>

        <div>
          <h1 className="text-xl font-semibold">
            {page}
          </h1>

          <p className="text-sm text-slate-400">
            Sistem Manajemen Gudang
          </p>
        </div>

      </div>

      <div className="hidden md:block">
        <input
          disabled
          placeholder="Search (Coming Soon)"
          className="
          w-72
          rounded-lg
          border
          border-slate-700
          bg-slate-800
          px-4
          py-2
          text-sm
          placeholder:text-slate-500
          "
        />
      </div>
    </header>
  );
}