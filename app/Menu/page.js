import React from "react";
import { IoMdArrowForward } from "react-icons/io";

const Menupage = () => {
  return (
    <header className="w-full sticky top-0 z-50 bg-white">
      <div className="flex flex-col md:flex-row items-center justify-between px-4 sm:px-6 md:px-10 lg:px-20 py-2 md:py-3">
        {/* LOGO */}
        <div className="logo w-[100px] sm:w-[120px] md:w-[125px] mb-2 md:mb-0">
          <img src="/images/google.png" alt="logo" />
        </div>

        {/* ALL-MENU */}
        <nav className="hidden md:block w-full md:w-auto">
          <ul className="flex flex-col md:flex-row items-start md:items-center gap-3 md:gap-5 lg:gap-8 text-[16px] lg:text-[18px]">
            <li className="border-b md:border-none cursor-pointer transition text-text">
              Home
            </li>
            <li className="cursor-pointer transition text-[#1E1E1E]">About</li>
            <li className="cursor-pointer transition text-[#1E1E1E]">Pricing</li>
            <li className="cursor-pointer transition text-[#1E1E1E]">Blog</li>
            <li className="cursor-pointer transition text-[#1E1E1E]">Resources</li>
          </ul>
        </nav>

        {/* TIME-BUTTON */}
        <div className="py-2">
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