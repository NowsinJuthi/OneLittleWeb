import { Check } from "lucide-react";
import React from "react";
import { RiStarSFill } from "react-icons/ri";

const Choosepage = () => {
  return (
    <section className="max-w-7xl mx-auto px-6 md:px-12 py-16">
      <div className="relative bg-[#FFF1F5] rounded-[32px] p-8 md:p-14 flex flex-col md:flex-row items-center gap-12 overflow-hidden">
        {/* LEFT CONTENT */}
        <div className="flex-1">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight mb-4">
            Few Reasons Why <br />
            <span className="text-text">People Choose Us</span>
          </h2>

          <p className="text-black mb-8 max-w-md text-[14px]">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
            ad minim veniam, quis nostrud exercitation
          </p>

          <ul className="space-y-4 mb-8">
            <li className="flex items-center gap-3">
              <div className="bg-[#FFD6E1] p-1.5 rounded-full">
                <Check size={16} className="text-text" />
              </div>
              <span className="text-gray-700 font-medium">
                Brilliant Client Service
              </span>
            </li>

            <li className="flex items-center gap-3">
              <div className="bg-[#FFD6E1] p-1.5 rounded-full">
                <Check size={16} className="text-text" />
              </div>
              <span className="text-gray-700 font-medium">
                Flexibility & Adaptability
              </span>
            </li>

            <li className="flex items-center gap-3">
              <div className="bg-[#FFD6E1] p-1.5 rounded-full">
                <Check size={16} className="text-text" />
              </div>
              <span className="text-gray-700 font-medium">
                We make it Personal
              </span>
            </li>

            <li className="flex items-center gap-3">
              <div className="bg-[#FFD6E1] p-1.5 rounded-full">
                <Check size={16} className="text-text" />
              </div>
              <span className="text-gray-700 font-medium">
                Expert Team Members
              </span>
            </li>
          </ul>

          <button className="bg-text hover:bg-[#d6336c] text-white px-7 py-3 rounded-xl font-semibold shadow-md transition">
            Schedule A Meeting →
          </button>
        </div>

        {/* RIGHT-SIDE */}
        <div className="flex-1 relative flex justify-center items-center">
          {/* background blob shape */}
         <div className="absolute top-18 -rotate-180 w-[500px] h-[312.5px] bg-[#FAC4D2] rounded-full shadow-[inset_3px_5px_4px_0px_#00000012]"></div>

          {/* small info card */}
          <div className="absolute top-3 -left-15 bg-white rounded-xl shadow-[16px_28px_38.6px_-10px_#BF214A47] p-3 w-[254px] h-[105px] flex items-center gap-3">
            {/* room image */}
            <img
              src="/images/room.png"
              alt="room"
              className="h-full w-auto object-contain rounded-md"
            />

            {/* info details */}
            <div className="flex flex-col justify-between h-full py-1">
              {/* three line bars */}
              <div className="flex flex-col gap-1">
                <div className="w-24 h-1 bg-[#D9D9D9] rounded-md"></div>
                <div className="w-16 h-1 bg-[#D9D9D9] rounded-md"></div>
                <div className="w-8 h-1 bg-[#D9D9D9] rounded-md"></div>
              </div>

              {/* stars */}
              <div className="flex text-[#FF9D00]">
                <RiStarSFill />
                <RiStarSFill />
                <RiStarSFill />
                <RiStarSFill />
              </div>

              {/* price */}
              <p className="text-text font-medium ">
                <span className="text-[15px]">$75/</span>{" "}
                <span className="text-black font-[1px]">night</span>
              </p>
            </div>
          </div>

          {/* boxes */}
          <div className="absolute -top-1 left-92 bg-white rounded-[17px] shadow-[-15px_21px_38.6px_0px_#BF214A47] p-3  flex items-center gap-3">
            {/* room image */}
            <img
              src="/images/logo.png"
              className="h-full w-auto object-contain rounded-md"
            />
          </div>

          {/* calender*/}
          <div className="absolute top-62 -left-19 bg-white rounded-xl shadow-[29px_21px_38.6px_0px_#BF214A47] p-3 w-[211px] h-[170px]">
            {/* room image */}
            <img
              src="/images/calender.png"
              alt="room"
              className="h-full w-auto object-contain rounded-md"
            />
          </div>

          {/* main image */}
          <div className="images w-[327px] h-[437px] ">
            <img
              src="/images/man.png"
              alt="person"
              className="relative z-10 -top-14"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Choosepage;
