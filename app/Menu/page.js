import React from "react";
import { IoMdArrowForward } from "react-icons/io";

const Menupage = () => {
  return (
    <header className="w-full sticky top-0 z-100">
      <div className="flex items-center justify-between px-20 py-1.5">
        {/* LOGO */}
        <div className="logo w-[125px] ">
          <img
            src="/images/google.png"
            alt="logo"
            className=""
          />
        </div>

        {/* ALL-MENU */}
        <nav className="hidden md:block">
          <ul className="flex items-center gap-8 text-[18px]">
            <li className="border-b cursor-pointer transition text-text">Home</li>
            <li className="cursor-pointer transition text-[#1E1E1E]">About</li>
            <li className="cursor-pointer transition text-[#1E1E1E]">Pricing</li>
            <li className="cursor-pointer transition text-[#1E1E1E]">Blog</li>
            <li className="cursor-pointer transition text-[#1E1E1E]">Resources</li>
          </ul>
        </nav>

        {/* TIME-BUTTON */}
        <div className="py-1.5">
          <button className="bg-text text-white px-5 py-2.5 rounded-lg font-medium transition  flex items-center gap-2">
            Schedule A Meeting
            <IoMdArrowForward />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Menupage;
