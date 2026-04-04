"use client";

import React from "react";
import { Check } from "lucide-react";
import { RiStarSFill } from "react-icons/ri";

const Choosepage = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 py-16">
      <div className="relative bg-[#FFF1F5] rounded-[32px] p-6 sm:p-8 md:p-14 flex flex-col md:flex-row items-center gap-8 sm:gap-10 md:gap-12 overflow-hidden">
        {/* LEFT CONTENT */}
        <div className="flex-1 text-center md:text-left">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 leading-tight mb-4">
            Few Reasons Why <br />
            <span className="text-text">People Choose Us</span>
          </h2>

          <p className="text-black mb-8 w-full sm:w-[380px] md:w-[457px] text-[13px] sm:text-[14px] md:text-[14px] mx-auto md:mx-0">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
            ad minim veniam, quis nostrud exercitation
          </p>

          <ul className="space-y-3 sm:space-y-4 mb-8">
            {[
              "Brilliant Client Service",
              "Flexibility & Adaptability",
              "We make it Personal",
              "Expert Team Members"
            ].map((text, idx) => (
              <li key={idx} className="flex items-center justify-center md:justify-start gap-2 sm:gap-3">
                <div className="bg-[#FFD6E1] p-1.5 rounded-full">
                  <Check size={16} className="text-text" />
                </div>
                <span className="text-[#1E1E1E] font-bold text-[14px] sm:text-[16px]">{text}</span>
              </li>
            ))}
          </ul>

          <button className="bg-text hover:bg-[#d6336c] text-white px-5 sm:px-7 py-2 sm:py-3 rounded-xl font-semibold shadow-md transition text-sm sm:text-base">
            Schedule A Meeting →
          </button>
        </div>

        {/* RIGHT-SIDE */}
        <div className="flex-1 relative flex justify-center items-center w-full md:w-auto mt-8 md:mt-0">
          {/* background blob shape */}
          <div className="absolute top-16 sm:top-18 -rotate-180 w-[250px] sm:w-[400px] md:w-[500px] h-[160px] sm:h-[250px] md:h-[312.5px] bg-[#FAC4D2] rounded-full shadow-[inset_3px_5px_4px_0px_#00000012]"></div>

          {/* small info card */}
          <div className="absolute top-2 sm:top-3 -left-8 sm:-left-12 md:-left-15 bg-white rounded-xl shadow-[16px_28px_38.6px_-10px_#BF214A47] p-2 sm:p-3 w-[180px] sm:w-[230px] md:w-[254px] h-[80px] sm:h-[100px] md:h-[105px] flex items-center gap-2 sm:gap-3">
            <img
              src="/images/room.png"
              alt="room"
              className="h-full w-auto object-contain rounded-md"
            />
            <div className="flex flex-col justify-between h-full py-1">
              <div className="flex flex-col gap-1">
                <div className="w-20 h-1 bg-[#D9D9D9] rounded-md"></div>
                <div className="w-16 h-1 bg-[#D9D9D9] rounded-md"></div>
                <div className="w-8 h-1 bg-[#D9D9D9] rounded-md"></div>
              </div>
              <div className="flex text-[#FF9D00]">
                <RiStarSFill />
                <RiStarSFill />
                <RiStarSFill />
                <RiStarSFill />
              </div>
              <p className="text-text font-medium text-[12px] sm:text-[14px]">
                <span className="text-[11px] sm:text-[13px]">$75/</span>{" "}
                <span className="text-black font-[1px]">night</span>
              </p>
            </div>
          </div>

          {/* boxes */}
          <div className="absolute -top-1 left-48 sm:left-72 md:left-92 bg-white rounded-[17px] shadow-[-15px_21px_38.6px_0px_#BF214A47] p-2 sm:p-3 flex items-center gap-2 sm:gap-3">
            <img
              src="/images/logo.png"
              className="h-full w-auto object-contain rounded-md"
            />
          </div>

          {/* calender */}
          <div className="absolute top-48 sm:top-56 md:top-62 -left-12 sm:-left-16 md:-left-19 bg-white rounded-xl shadow-[29px_21px_38.6px_0px_#BF214A47] p-2 sm:p-3 w-[160px] sm:w-[200px] md:w-[211px] h-[140px] sm:h-[160px] md:h-[170px]">
            <img
              src="/images/calender.png"
              alt="calendar"
              className="h-full w-auto object-contain rounded-md"
            />
          </div>

          {/* main image */}
          <div className="images w-[220px] sm:w-[280px] md:w-[327px] h-[300px] sm:h-[380px] md:h-[437px]">
            <img
              src="/images/man.png"
              alt="person"
              className="relative z-10 -top-12 sm:-top-13.5 -left-3.5"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Choosepage;