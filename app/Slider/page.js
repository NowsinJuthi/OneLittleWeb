"use client";

import React from "react";
import { IoMdArrowForward } from "react-icons/io";

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden overflow-hidde h-[480.5px]">

      <div className="bg-gradient-to-b from-text/12 to-white h-12"/>
      {/* floating icons */}
      <img
        src="/images/airbnb.png"
        className="absolute z-10 top-20 left-[18%] w-16 rotate-[-2deg]"
      />

      <img
        src="/images/booking.png"
        className="absolute z-10 top-24 right-[20%] w-16 rotate-[1deg]"
      />

      <img
        src="/images/stripe.png"
        className="absolute z-10 bottom-9 left-[18%] w-16 pb-9"
      />

      <img
        src="/images/tripadvisor.png"
        className="absolute z-10 bottom-24 right-[19%] top-80 w-20 rotate-[30deg]"
      />
      {/* grid background */}
      <div className="absolute z-0 inset-0 bg-[linear-gradient(#F2F2F2_1px,transparent_1px),linear-gradient(90deg,#F2F2F2_1px,transparent_1px)] bg-[size:60px_60px]" />

      {/* content */}
      <div className="relative max-w-[700px] mx-auto text-center mt-8 p-6 rounded-[100%] bg-white/5 backdrop-blur-[1px]">
        <h1 className="text-[48px] md:text-5xl font-bold text-black">
          Airbnb Assistants For
        </h1>

        <h2 className="text-[38.13px] md:text-4xl font-medium mt-2 text-black">
          Property Management
        </h2>

        <p className="text-black text-wrap mt-6 text-[14px] font-medium">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod 
          tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam,
          quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. 
        </p>

        {/* buttons */}
        <div className="mt-8 flex flex-col items-center gap-3">
          <button className="bg-text text-white px-6 py-3 rounded-lg font-medium flex items-center gap-2 shadow-md hover:opacity-90 transition">
            Schedule A Meeting
            <IoMdArrowForward />
          </button>

          <a href="#" className="text-sm underline text-gray-700">
            See Pricing
          </a>
        </div>
      </div>

      {/* small dots */}
      <div className="absolute top-24 left-[6%] w-[13px] h-[13px] bg-[#635BFF] rounded-full" />
      <div className="absolute top-70 left-[12%] w-[13px] h-[13px] bg-[#FF5A5F] rounded-full" />
      <div className="absolute top-112 left-[6%] w-[7px] h-[7px] bg-[#FFEC5A] rounded-full" />
      <div className="absolute top-16 right-[50%] w-[15px] h-[15px] bg-[#34E0A1] rounded-full" />
      <div className="absolute bottom-6 left-[50%] w-[13px] h-[13px] shadow shadow-[#000000]/25 shadow-inner bg-[#5AF9FF] rounded-full" />
      <div className="absolute top-38 right-[15%] w-[13px] h-[13px] bg-[#FFEC5A] rounded-full" />      
      <div className="absolute bottom-24 right-[9%] w-[7px] h-[7px] bg-[#0C3B7C] rounded-full" />
    </section>
  );
};

export default HeroSection;
