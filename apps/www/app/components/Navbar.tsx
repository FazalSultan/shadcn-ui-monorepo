"use client";
import Link from "next/link";
import SignOut from "./SignOut";
import { useState } from "react";
import { Menu, X } from "lucide-react"; 
import { Mountain } from "lucide-react"; 

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="   px-4 h-16 flex items-center justify-between relative shadow">
      <div className="text-2xl font-semibold cursor-pointer flex items-center justify-center gap-2">
        <Link href="/">TRIPS Travel    </Link>
        <Mountain />
      </div>

      <ul className="hidden md:flex gap-7 font-bold items-center">
        <li>
          <Link href='/dashboard'>Blogs</Link>
          
          </li>
        <li>Sports</li>
        <li>Travel</li>
        <li>
          <SignOut />
        </li>
      </ul>

      <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? <X size={28} /> : <Menu size={28} />}
      </button>

      {isOpen && (
        <ul className="absolute top-16 left-0 w-full navbar flex flex-col items-center gap-5 py-6 font-bold md:hidden shadow-md z-30 ">
          <li>Article</li>
          <li>Sports</li>
          <li>Travel</li>
          <li>
            <SignOut />
          </li>
        </ul>
      )}
    </nav>

  );
};

export default Navbar;
