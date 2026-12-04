"use client";
import React from "react";
import { Menu } from "lucide-react";
import dynamic from "next/dynamic";
import { useState } from "react";

const Sidebar = dynamic(() => import("./sideBar"), { ssr: false });

const HumborgerMenue = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const open = () => {
    setMounted(true);
    // let the closed sidebar mount first so the slide-in transition still plays
    setTimeout(() => setSidebarOpen(true), 60);
  };

  return (
    <div>
      <div className=" items-center  flex space-x-2 cursor-pointer hover:bg-[#37475a] px-2 py-1 rounded">
        <Menu
          onClick={open}
          className="text-white text-lg"
          suppressHydrationWarning
        />
        <span className="text-sm hidden sm:block">All</span>
      </div>
      <div>
        {mounted && <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />}
      </div>
    </div>
  );
};

export default HumborgerMenue;
