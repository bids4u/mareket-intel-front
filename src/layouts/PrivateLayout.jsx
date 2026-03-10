import { Outlet } from "react-router-dom";
import { useState } from "react";
import PrivateSidebar from "../components/layout/PrivateSidebar";
import Navbar from "../components/layout/Navbar";

export default function PrivateLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen bg-gray-100">

      {/* Sidebar */}
      <PrivateSidebar
        open={sidebarOpen}
        setOpen={setSidebarOpen}
      />

      {/* Content */}
      <div className="flex flex-col flex-1">

        <Navbar
          title="Management Portal"
          toggleSidebar={() => setSidebarOpen(true)}
        />

        <main className="flex-1 p-6 overflow-auto">
          <Outlet />
        </main>

      </div>
    </div>
  );
}