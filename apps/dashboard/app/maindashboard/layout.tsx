"use client";

import { useState } from "react";
import SideBar from "@/app/components/SideBar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  return (
    <div className="flex flex-col bg-gray-300 h-screen">
      <div className="flex flex-1">
        <SideBar isSidebarOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />

        <main
          className={`transition-all duration-300 flex-1 p-3 ${
            isSidebarOpen ? "ml-0" : "ml-0"
          }`}
        >
          {children}
        </main>
      </div>
    </div>
  );
}


