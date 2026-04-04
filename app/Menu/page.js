"use client"

import React, { useState } from "react";
import { IoMdArrowForward } from "react-icons/io";
import { HiOutlineMenu, HiOutlineX } from "react-icons/hi"; // Hamburger icons

const Menupage = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="w-full sticky top-0 z-50 bg-white shadow-md">
      <div className="flex  md:flex-row items-center justify-between px-4 sm:px-6 md:px-10 lg:px-20 py-2 md:py-3">
        
        {/* LOGO */}
        <div className="logo pt-2 md:pt-0 pl-20 md:pl-0 w-[300px] md:w-[100px]  sm:w-[120px] md:w-[125px] mb-2 md:mb-0">
          <img src="/images/google.png" alt="logo" />
        </div>

        {/* MOBILE MENU TOGGLE */}
        <div className="md:hidden flex absolute left-5 top-7">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-2xl text-text focus:outline-none"
          >
            {menuOpen ? <HiOutlineX /> : <HiOutlineMenu />}
          </button>
        </div>

        
         {/* ALL-MENU */}
        <nav
          className={`absolute top-full left-0 w-full bg-white md:static md:flex md:w-auto bg-white/5 backdrop-blur-[10px] md:mt-0 shadow-md md:shadow-none transition-all duration-300 ${
            menuOpen ? "flex flex-col" : "hidden"
          }`}
        >
          <ul className="flex flex-col md:flex-row items-start md:items-center gap-3 md:gap-5 lg:gap-8 text-[16px] lg:text-[18px] px-4 md:px-0 py-4 md:py-0">
            <li className="border-b border-text sm:border-b md:border-text text-text cursor-pointer py-2 md:py-0">Home</li>
            <li className="cursor-pointer py-2 md:py-0">About</li>
            <li className="cursor-pointer py-2 md:py-0">Pricing</li>
            <li className="cursor-pointer py-2 md:py-0">Blog</li>
            <li className="cursor-pointer py-2 md:py-0">Resources</li>
          </ul>
        </nav>

        {/* TIME-BUTTON */}
        <div className="py-2 ml-5 md:ml-3 md:mt-0">
          <button className="bg-text text-white px-3 sm:px-4 lg:px-5 py-2 rounded-lg font-medium flex items-center gap-1 sm:gap-2 text-xs sm:text-sm md:text-base whitespace-nowrap">
            Schedule A Meeting
            <IoMdArrowForward className="text-sm sm:text-base" />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Menupage;