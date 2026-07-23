"use client";

import { useState } from "react";

import Sidebar from "./Sidebar";
import Header from "./Header";
import MobileDrawer from "./MobileDrawer";

export default function AppShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-slate-950 text-white">

      {/* Desktop Sidebar */}
      <Sidebar />

      {/* Mobile Drawer */}
      <MobileDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
      />

      {/* Main Content */}
      <div className="flex flex-1 flex-col">

        <Header
          onMenuClick={() => setDrawerOpen(true)}
        />

        <main
          className="
            flex-1
            overflow-y-auto
            p-6
          "
        >
          {children}
        </main>

      </div>

    </div>
  );
}