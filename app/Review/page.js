import React from "react";
import { RiStarSFill } from "react-icons/ri";

const Reviewpage = () => {
  return (
    <div className="main">
      <h1 className="font-bold text-3xl text-center">
        Check Our Clients <span className="text-text">Review</span>
      </h1>
      <p className="mt-3 text-center text-gray-600 max-w-3xl mx-auto">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
        tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim
        veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea
        commodo consequat.
      </p>

      <div className="mt-12 flex flex-col md:flex-row gap-8">
        {/* Card 1 */}
        {/* Card 1 */}
        <div className="w-[550px] bg-[#F6F6F6] rounded-2xl p-6 flex flex-col md:flex-row items-center gap-4 shadow-md relative">
          <img
            className="rounded-full h-24 w-24 -ml-16 md:-ml-14 object-cover"
            src="/images/jenny.png"
            alt=""
          />
          <div className="flex-1">
            <h2 className="font-semibold text-lg">Jenny Wilson</h2>
            <p className="text-gray-600 text-sm mt-2 w-75">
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
        <div className="w-[550px] bg-white shadow-[0px_4px_77.4px_0px_#88888869] rounded-2xl p-6 flex flex-col md:flex-row items-center gap-4">
          <img
            className="rounded-full h-24 w-24 object-cover"
            src="/images/esther.png"
            alt=""
          />
          <div>
            <h2 className="font-semibold text-lg">Jenny Wilson</h2>
            <p className="text-gray-600 text-sm mt-2">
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
        <div className="w-[590px] bg-[#F6F6F6] rounded-2xl p-6 flex flex-col md:flex-row items-center gap-4 shadow-md">
          <img
            className="rounded-full h-24 w-24 object-cover"
            src="/images/robert.png"
            alt=""
          />
          <div>
            <h2 className="font-semibold text-lg">Jenny Wilson</h2>
            <p className="text-gray-600 text-sm mt-2">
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
