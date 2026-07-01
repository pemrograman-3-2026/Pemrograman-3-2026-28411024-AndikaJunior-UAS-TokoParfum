'use client'

import Navbar from "@/componen/layouts/Navbar";
import Sidebar from "@/componen/layouts/Sidebar";
import { adminMenu } from "@/componen/menu/admin.menu";

import React, { useState } from "react";

export default function AdminLayout ({
    children
  }: Readonly<{
    children: React.ReactNode
  }>
) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="d-flex min-vh-100 w-100 bg-light" style={{ overflowX: "hidden" }}>
      
      <div
        className={`sidebar-backdrop ${sidebarOpen ? "show" : ""}`}
        onClick={() => setSidebarOpen(false)}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100vw",
          height: "100vh",
          backgroundColor: "rgba(0,0,0,0.4)",
          zIndex: 998,
          display: sidebarOpen ? "block" : "none"
        }}
      />
      
      <Sidebar
        isOpen={sidebarOpen}
        listMenu={adminMenu}
        collapsed={collapsed}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="flex-grow-1 d-flex flex-column" style={{ minWidth: 0 }}>
        <Navbar
          onToggleSidebar={() => setSidebarOpen((prev) => !prev)}
          onToggleCollapse={() => setCollapsed((prev) => !prev)}
        />

        <main className="p-4 flex-grow-1 bg-light text-dark">
          {children}
        </main>
      </div>
    </div>
  )
}