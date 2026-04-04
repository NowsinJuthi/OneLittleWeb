"use client";

import React from "react";
import { Check } from "lucide-react";
import { RiStarSFill } from "react-icons/ri";

const Choosepage = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 py-16">
      <div className="relative bg-[#FDEBF0] rounded-[33px] border border-[#F8BECD]
       p-6 sm:p-8 md:p-14 flex flex-col md:flex-row items-center
        gap-8 sm:gap-10 md:gap-12 overflow-hidden">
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
            <li className="flex items-center justify-center md:justify-start gap-2 sm:gap-3">
              <div className="bg-[#FFD6E1] p-1.5 rounded-full">
                <Check size={16} className="text-text" />
              </div>
              <span className="text-[#1E1E1E] font-bold text-[14px] sm:text-[16px]">
                Brilliant Client Service
              </span>
            </li>

            <li className="flex items-center justify-center md:justify-start gap-2 sm:gap-3">
              <div className="bg-[#FFD6E1] p-1.5 rounded-full">
                <Check size={16} className="text-text" />
              </div>
              <span className="text-[#1E1E1E] font-bold text-[14px] sm:text-[16px]">
                Flexibility & Adaptability
              </span>
            </li>

            <li className="flex items-center justify-center md:justify-start gap-2 sm:gap-3">
              <div className="bg-[#FFD6E1] p-1.5 rounded-full">
                <Check size={16} className="text-text" />
              </div>
              <span className="text-[#1E1E1E] font-bold text-[14px] sm:text-[16px]">
                We make it Personal
              </span>
            </li>

            <li className="flex items-center justify-center md:justify-start gap-2 sm:gap-3">
              <div className="bg-[#FFD6E1] p-1.5 rounded-full">
                <Check size={16} className="text-text" />
              </div>
              <span className="text-[#1E1E1E] font-bold text-[14px] sm:text-[16px]">
                Expert Team Members
              </span>
            </li>
          </ul>

          <button className="bg-text text-white px-5 sm:px-7 py-2 sm:py-3 rounded-xl font-semibold shadow-md transition text-sm sm:text-base">
            Schedule A Meeting →
          </button>
        </div>

        {/* RIGHT-SIDE */}
        <div className="flex-1 relative flex justify-center items-center w-full md:w-auto mt-8 md:mt-0">
          {/* background blob shape */}
          <div
            className="absolute top-16 sm:top-18 -rotate-180 w-[385px] sm:w-[400px] md:w-[520px]
           h-[232px] sm:h-[250px] md:h-[312.5px] bg-[#FAC4D2] rounded-full shadow-[inset_3px_5px_4px_0px_#00000012]"
          ></div>

          {/* small info card */}
          <div
            className="absolute m-5 md:m-0 top-2 sm:top-3 -left-8
           sm:-left-12 md:-left-15 bg-white rounded-xl 
           shadow-[16px_28px_38.6px_-10px_#BF214A47] md:p-2 p-1 sm:p-3 
           w-[150px] sm:w-[230px] md:w-[254px] h-[80px] sm:h-[100px] md:h-[105px] flex items-center gap-2 sm:gap-3"
          >
            <img
              src="/images/room.png"
              alt="room"
              className="h-full w-[60px] sm:w-[70px] md:w-auto object-cover rounded-lg"
            />
            <div className="flex flex-col justify-between h-full py-1">
              <div className="flex flex-col gap-1">
                <div className="md:w-20 w-14 h-1 bg-[#D9D9D9] rounded-md"></div>
                <div className="md:w-16 w-10 h-1 bg-[#D9D9D9] rounded-md"></div>
                <div className="md:w-8 w-5 h-1 bg-[#D9D9D9] rounded-md"></div>
              </div>
              <div className="flex text-[#FF9D00] w-10 md:w-full">
                <RiStarSFill />
                <RiStarSFill />
                <RiStarSFill />
                <RiStarSFill />
              </div>
              <p className="text-text font-medium text-[12px] sm:text-[14px]">
                <span className="text-[8px] sm:text-[13px]">$75/</span>{" "}
                <span className="text-black font-[1px] text-[7px] md:text-[10px]">
                  night
                </span>
              </p>
            </div>
          </div>

          {/* boxes */}
          <div
            className="absolute md:-top-1 top-6 left-62 sm:left-72
           md:left-92 bg-white rounded-[17px]
            shadow-[-15px_21px_38.6px_0px_#BF214A47]
             p-2 sm:p-3 flex items-center gap-2 sm:gap-3"
          >
            <img
              src="/images/logo.png"
              className="h-20 w-20 md:h-full md:w-auto object-contain rounded-md"
            />
          </div>

          {/* calender */}
          <div className="absolute top-50 sm:top-56 md:top-62 -left-3 sm:-left-16 md:-left-19 bg-white rounded-xl shadow-[29px_21px_38.6px_0px_#BF214A47] p-2 sm:p-3 w-[100px] md:w-[211px] h-[100px] md:h-[170px]">
            <img
              src="/images/calender.png"
              alt="calendar"
              className="md:h-full md:w-auto object-contain rounded-md"
            />
          </div>

          {/* main image */}
          <div className="images w-[220px] sm:w-[280px] md:w-[327px] h-[300px] sm:h-[380px] md:h-[437px]">
            <img
              src="/images/man.png"
              alt="person"
              className="relative z-10 md:-top-13.5 sm:-top-13.5 md:-left-3.5 left-2"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Choosepage;
