"use client";

import React from "react";
import { IoMdArrowForward } from "react-icons/io";

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden bg-[#f7f7f7] py-24">

      {/* grid background */}
      <div className="absolute inset-0 bg-[linear-gradient(#e5e5e5_1px,transparent_1px),linear-gradient(90deg,#e5e5e5_1px,transparent_1px)] bg-[size:60px_60px]" />

      {/* floating icons */}
      <img
        src="/images/airbnb.png"
        className="absolute top-20 left-[20%] w-16 rotate-[-20deg] shadow-lg rounded-xl"
      />

      <img
        src="/images/booking.png"
        className="absolute top-24 right-[20%] w-16 rotate-[20deg] shadow-lg rounded-xl"
      />

      <img
        src="/images/stripe.png"
        className="absolute bottom-20 left-[25%] w-16 rotate-[15deg] shadow-lg rounded-xl"
      />

      <img
        src="/images/tripadvisor.png"
        className="absolute bottom-24 right-[25%] w-16 rotate-[-20deg] shadow-lg rounded-xl"
      />

      {/* content */}
      <div className="relative max-w-3xl mx-auto text-center px-6">

        <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
          Airbnb Assistants For
        </h1>

        <h2 className="text-3xl md:text-4xl font-semibold mt-2 text-gray-800">
          Property Management
        </h2>

        <p className="text-gray-600 mt-6 text-[15px] leading-relaxed">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua.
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
      <div className="absolute top-32 left-[10%] w-2 h-2 bg-blue-500 rounded-full" />
      <div className="absolute top-16 right-[40%] w-2 h-2 bg-green-500 rounded-full" />
      <div className="absolute bottom-16 left-[40%] w-2 h-2 bg-yellow-500 rounded-full" />
      <div className="absolute bottom-24 right-[10%] w-2 h-2 bg-indigo-500 rounded-full" />

    </section>
  );
};

export default HeroSection;