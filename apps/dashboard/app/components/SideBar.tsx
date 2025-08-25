"use client";
import React from "react";
import {
  PanelRight,
  PanelRightOpen,
  Shield,
  FolderKanban,
  Banknote,
  DollarSign,
} from "lucide-react";

interface SidebarProps {
  isSidebarOpen: boolean;
  toggleSidebar: () => void;
}

const SideBar = ({ isSidebarOpen, toggleSidebar }: SidebarProps) => {
  return (
    <div
      className={`bg-gray-800 text-white transition-all duration-300 
        ${isSidebarOpen ? "w-64" : "w-16"}`}
    >
      <button
        onClick={toggleSidebar}
        className="p-2 hover:bg-gray-700 w-full "
      >
        {isSidebarOpen ? <PanelRightOpen /> : <PanelRight />}
      </button>

      <ul className="mt-2">
        <li className="p-2 flex items-center space-x-2 hover:bg-gray-700 cursor-pointer border-y border-y-white-500">
          <DollarSign />
          {isSidebarOpen && <span>Investors</span>}
        </li>
        <li className="p-2 flex items-center space-x-2 hover:bg-gray-700 cursor-pointer border-b border-b-white-500">
          <FolderKanban />
          {isSidebarOpen && <span>Projects</span>}
        </li>
        <li className="p-2 flex items-center space-x-2 hover:bg-gray-700 cursor-pointer border-b border-b-white-500">
          <Banknote />
          {isSidebarOpen && <span>Expenses</span>}
        </li>
        <li className="p-2 flex items-center space-x-2 hover:bg-gray-700 cursor-pointer border-b border-b-white-500">
          <Shield />
          {isSidebarOpen && <span>Admin</span>}
        </li>
      </ul>
    </div>
  );
};

export default SideBar;


