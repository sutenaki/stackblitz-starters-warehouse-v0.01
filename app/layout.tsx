import "./globals.css";

import AppShell from "./components/layout/AppShell";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sistem Manajemen Gudang",
  description: "-----",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className="bg-slate-950 text-white antialiased">

        <AppShell>
          {children}
        </AppShell>

      </body>
    </html>
  );
}