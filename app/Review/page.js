import React from "react";
import { RiStarSFill } from "react-icons/ri";

const Reviewpage = () => {
  return (
    <div className="main px-4 sm:px-6 md:px-10 py-10">
      {/* HEADER */}
      <h1 className="font-bold text-[28px] sm:text-[32px] md:text-[36px] text-center">
        Check Our Clients <span className="text-text">Review</span>
      </h1>
      <p className="mt-3 text-center text-black text-[12px] sm:text-[14px] md:text-[16px] font-medium px-4 sm:px-20 md:px-40 lg:px-130">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
        tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim
        veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea
        commodo consequat.
      </p>

      {/* CARDS */}
      <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 justify-center">
        {/* Card 1 */}
        <div className="w-full bg-[#F6F6F6] rounded-xl p-6 flex flex-col 
        md:flex-row items-center gap-4 border border-[#F6F6F6] relative">
          <img
            className="rounded-full h-24 w-24 object-cover"
            src="/images/jenny.png"
            alt="Jenny Wilson"
          />
          <div className="flex-1">
            <h2 className="font-semibold text-lg">Jenny Wilson</h2>
            <p className="text-black text-[14px] font-medium mt-2">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>
            <div className="flex mt-2 text-[#FF9D00]">
              <RiStarSFill />
              <RiStarSFill />
              <RiStarSFill />
              <RiStarSFill />
            </div>
          </div>
        </div>

        {/* Card 2 */}
        <div className="w-full bg-white shadow-[0px_4px_77.4px_0px_#88888869] rounded-2xl p-6 flex flex-col md:flex-row items-center gap-4">
          <img
            className="rounded-full h-24 w-24 object-cover"
            src="/images/esther.png"
            alt="Esther Howard"
          />
          <div>
            <h2 className="font-semibold text-lg">Esther Howard</h2>
            <p className="text-black text-[14px] font-medium mt-2">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>
            <div className="flex mt-2 text-[#FF9D00]">
              <RiStarSFill />
              <RiStarSFill />
              <RiStarSFill />
              <RiStarSFill />
            </div>
          </div>
        </div>

        {/* Card 3 */}
        <div className="w-full bg-[#F6F6F6] border border-[#F6F6F6] rounded-2xl p-6 flex
         flex-col md:flex-row items-center gap-4 ">
          <img
            className="rounded-full h-24 w-24 object-cover"
            src="/images/robert.png"
            alt="Robert Fox"
          />
          <div>
            <h2 className="font-semibold text-lg">Robert Fox</h2>
            <p className="text-black text-[14px] font-medium mt-2">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>
            <div className="flex mt-2 text-[#FF9D00]">
              <RiStarSFill />
              <RiStarSFill />
              <RiStarSFill />
              <RiStarSFill />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reviewpage;