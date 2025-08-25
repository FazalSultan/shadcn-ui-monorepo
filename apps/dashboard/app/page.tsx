"use client";

import { useState } from "react";
import MainContent from "./components/MainContent";
import SideBar from "./components/SideBar";

export default function DashboardHome() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  return (
    <div className="flex flex-1 bg-gray-300 h-screen">
      <SideBar isSidebarOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />
      
      <main
        className={`transition-all duration-300 flex-1 p-3 ${
          isSidebarOpen ? "ml-0" : "ml-0"
        }`}
      >
        <MainContent />
      </main>
    </div>
  );
}
