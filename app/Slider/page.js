"use client";

import React from "react";
import { IoMdArrowForward } from "react-icons/io";

const Sliderpage = () => {
  return (
    <section className="relative h-[420px] sm:h-[450px] md:h-[480.5px]">
      <div className="bg-gradient-to-b from-text/12 to-white h-10 sm:h-12" />

      {/* floating icons */}
      <img
        src="/images/airbnb.png"
        className="absolute z-10 top-[15%] md:left-[18%] w-10 sm:w-12 md:w-16 rotate-[-2deg]"
      />

      <div className="relative">
        <img
          src="/images/booking.png"
          className="absolute z-10 top-7 left-[87%] sm:-left-[70%] md:left-[75%] w-10 sm:w-12 md:w-16 rotate-[1deg]"
        />
      </div>

      <img
        src="/images/stripe.png"
        className="absolute z-10 bottom-[8%] left-[18%] w-10 sm:w-12 md:w-16"
      />

      <img
        src="/images/tripadvisor.png"
        className="absolute z-10 bottom-[8%] md:bottom-[18%]  right-[19%] w-12 sm:w-16 md:w-20 rotate-[30deg]"
      />

      {/* grid background */}
      <div className="absolute z-0 inset-0 bg-[linear-gradient(#F2F2F2_1px,transparent_1px),linear-gradient(90deg,#F2F2F2_1px,transparent_1px)] bg-[size:40px_40px] sm:bg-[size:50px_50px] md:bg-[size:60px_60px]" />

      {/* content */}
      <div className="relative max-w-[90%] sm:max-w-[600px] md:max-w-[700px] mx-auto text-center mt-6 sm:mt-8 p-4 sm:p-6 rounded-[100%] bg-white/5 backdrop-blur-[1px]">
        <h1 className="text-[28px] sm:text-[36px] md:text-[48px] font-bold text-black">
          Airbnb Assistants For
        </h1>

        <h2 className="text-[22px] sm:text-[28px] md:text-[38.13px] font-medium mt-2 text-black">
          Property Management
        </h2>

        <p className="text-black mt-4 sm:mt-6 text-[12px] sm:text-[13px] md:text-[14px] font-medium">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad
          minim veniam, quis nostrud exercitation ullamco laboris nisi ut
          aliquip ex ea commodo consequat.
        </p>

        {/* buttons */}
        <div className="mt-6 sm:mt-8 flex flex-col items-center gap-3">
          <button className="bg-text text-white px-4 sm:px-5 md:px-6 py-2.5 md:py-3 rounded-lg font-medium flex items-center gap-2 text-sm sm:text-base shadow-md hover:opacity-90 transition whitespace-nowrap">
            Schedule A Meeting
            <IoMdArrowForward />
          </button>

          <a href="#" className="text-xs sm:text-sm underline text-gray-700">
            See Pricing
          </a>
        </div>
      </div>

      {/* small dots */}
      <div className="absolute top-[20%] left-[4%] w-[10px] sm:w-[13px] h-[10px] sm:h-[13px] bg-[#635BFF] shadow-[inset_0px_-2px_6.3px_0px_rgba(0,0,0,0.25)] rounded-full" />
      <div className="absolute top-[55%] left-[11%] w-[10px] sm:w-[13px] h-[10px] sm:h-[13px] bg-[#FF5A5F] shadow-[inset_0_-2px_6.3px_0_rgba(0,0,0,0.25)] rounded-full" />
      <div className="absolute top-[85%] left-[5%] w-[5px] sm:w-[7px] h-[5px] sm:h-[7px] bg-[#FFEC5A] shadow-[inset_0_-2px_6.3px_0_rgba(0,0,0,0.25)] rounded-full" />
      <div className="absolute top-[12%] right-[50%] w-[12px] sm:w-[15px] h-[12px] sm:h-[15px] bg-[#34E0A1] shadow-[inset_0_-2px_6.3px_0_rgba(0,0,0,0.25)] rounded-full" />
      <div className="absolute bottom-[4%] left-[50%] w-[10px] sm:w-[13px] h-[10px] sm:h-[13px] bg-[#5AF9FF] shadow-[inset_0_-2px_6.3px_0_rgba(0,0,0,0.25)] rounded-full" />
      <div className="absolute top-[33%] right-[16%] w-[10px] sm:w-[13px] h-[10px] sm:h-[13px] bg-[#FFEC5A] shadow-[inset_0_-2px_6.3px_0_rgba(0,0,0,0.25)] rounded-full" />
      <div className="absolute bottom-[20%] right-[9%] w-[5px] sm:w-[7px] h-[5px] sm:h-[7px] bg-[#0C3B7C] shadow-[inset_0_-2px_6.3px_0_rgba(0,0,0,0.25)] rounded-full" />
    </section>
  );
};

export default Sliderpage;
