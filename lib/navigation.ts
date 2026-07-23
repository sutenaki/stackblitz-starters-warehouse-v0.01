import { ReactNode } from "react";

export type NavigationItem = {
  href: string;
  label: string;
  icon?: ReactNode;
};

export const navigation: NavigationItem[] = [
  {
    href: "/dashboard",
    label: "Dashboard",
  },
  {
    href: "/inventory",
    label: "Inventaris",
  },
  {
    href: "/transactions",
    label: "Transaksi",
  },
  {
    href: "/reports",
    label: "Laporan",
  },
  {
    href: "/notes",
    label: "Catatan",
  },
  {
    href: "/settings",
    label: "Pengaturan",
  },
];