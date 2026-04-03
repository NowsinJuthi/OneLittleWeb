import React from "react";
import { Check, X } from "lucide-react";

const Packagespage = () => {
  return (
    <>
      <div className="pl-20 mb-5 flex justify-center gap-8">
        {/* CARD-1 */}
        <div className="w-[378px] rounded-xl border border-[#F7C7D2] px-6 pt-7 pb-10  bg-white">
          {/* title */}
          <h3 className="text-[22px] font-bold text-[#191D23]">Freebie</h3>

          <p className="text-[#64748B] text-[16px] mt-2">
            Ideal for individuals who need quick access to basic features.
          </p>

          {/* price */}
          <h1 className="text-[56px] font-semibold mt-6 text-[#191D23]">
            $0 <span className="text-[16px] text-[#4B5768]">/ Month</span>
          </h1>

          {/* button */}
          <button className="w-full text-[16px] mt-6 border border-text text-text py-2.5 rounded-md font-medium hover:bg-text hover:text-white transition">
            Get Started Now
          </button>

          {/* features */}
          <div className="mt-7 space-y-4 text-sm">
            {/* active */}
            <div className="flex items-center gap-3">
              <div className="bg-[#FAC4D2] p-1 rounded-full">
                <Check size={14} className="text-text" />
              </div>
              <p className="text-[#191D23] text-[16px] font-medium">
                20,000+ of PNG & SVG graphics
              </p>
            </div>

            <div className="flex items-center gap-3">
              <div className="bg-[#FAC4D2] p-1 rounded-full">
                <Check size={14} className="text-text" />
              </div>
              <p className="text-[#191D23] text-[16px] font-medium">
                Access to 100 million stock images
              </p>
            </div>

            {/* disabled */}
            <div className="flex items-center gap-3">
              <div className="bg-gray-200 p-1 rounded-full">
                <X size={14} className="text-gray-500" />
              </div>
              <p className="text-[#A0ABBB] text-[16px]">
                Upload custom icons and fonts
              </p>
            </div>

            <div className="flex items-center gap-3">
              <div className="bg-gray-200 p-1 rounded-full">
                <X size={14} className="text-gray-500" />
              </div>
              <p className="text-[#A0ABBB] text-[16px]">Unlimited Sharing</p>
            </div>

            <div className="flex items-center gap-3">
              <div className="bg-gray-200 p-1 rounded-full">
                <X size={14} className="text-gray-500" />
              </div>
              <p className="text-[#A0ABBB] text-[16px]">
                Upload graphics & video in up to 4k
              </p>
            </div>

            <div className="flex items-center gap-3">
              <div className="bg-gray-200 p-1 rounded-full">
                <X size={14} className="text-gray-500" />
              </div>
              <p className="text-[#A0ABBB] text-[16px]">Unlimited Projects</p>
            </div>

            <div className="flex items-center gap-3">
              <div className="bg-gray-200 p-1 rounded-full">
                <X size={14} className="text-gray-500" />
              </div>
              <p className="text-[#A0ABBB] text-[16px]">
                Instant Access to our design system
              </p>
            </div>

            <div className="flex items-center gap-3">
              <div className="bg-gray-200 p-1 rounded-full">
                <X size={14} className="text-gray-500" />
              </div>
              <p className="text-[#A0ABBB] text-[16px]">
                Create teams to collaborate on designs
              </p>
            </div>
          </div>
        </div>

        {/* CARD-2 */}
        <div className="w-[378px] rounded-xl border border-[#F7C7D2] px-6 pt-7  pb-10  bg-text text-white">
          {/* title */}
          <h3 className="text-[22px] font-bold ">Professional</h3>

          <p className=" text-[16px] mt-2">
            Ideal for individuals who who need advanced features and tools for
            client work.
          </p>

          {/* price */}
          <h1 className="text-[56px] font-semibold mt-6">
            $25 <span className="text-[16px]">/ Month</span>
          </h1>

          {/* button */}
          <button
            className="w-full text-[16px] mt-6 border border-text bg-white
         text-text py-2.5 rounded-md font-medium hover:bg-text hover:text-white transition"
          >
            Get Started Now
          </button>

          {/* features */}
          <div className="mt-7 space-y-4 text-sm">
            {/* active */}
            <div className="flex items-center gap-3">
              <div className="bg-[#FAC4D2] p-1 rounded-full">
                <Check size={14} className="text-text" />
              </div>
              <p className=" text-[16px] font-medium">
                20,000+ of PNG & SVG graphics
              </p>
            </div>

            <div className="flex items-center gap-3">
              <div className="bg-[#FAC4D2] p-1 rounded-full">
                <Check size={14} className="text-text" />
              </div>
              <p className="text-[16px] font-medium">
                Access to 100 million stock images
              </p>
            </div>

            {/* disabled */}
            <div className="flex items-center gap-3">
              <div className="bg-[#FAC4D2] p-1 rounded-full">
                <Check size={14} className="text-text" />
              </div>
              <p className=" text-[16px]">Upload custom icons and fonts</p>
            </div>

            <div className="flex items-center gap-3">
              <div className="bg-[#FAC4D2] p-1 rounded-full">
                <Check size={14} className="text-text" />
              </div>
              <p className="text-[16px]">Unlimited Sharing</p>
            </div>

            <div className="flex items-center gap-3">
              <div className="bg-[#FAC4D2] p-1 rounded-full">
                <Check size={14} className="text-text" />
              </div>
              <p className="text-[16px]">Upload graphics & video in up to 4k</p>
            </div>

            <div className="flex items-center gap-3">
              <div className="bg-[#FAC4D2] p-1 rounded-full">
                <Check size={14} className="text-text" />
              </div>
              <p className="text-[16px]">Unlimited Projects</p>
            </div>

            <div className="flex items-center gap-3">
              <div className="bg-gray-200 p-1 rounded-full">
                <X size={14} className="text-gray-500" />
              </div>
              <p className=" text-[16px]">
                Instant Access to our design system
              </p>
            </div>

            <div className="flex items-center gap-3">
              <div className="bg-gray-200 p-1 rounded-full">
                <X size={14} className="text-gray-500" />
              </div>
              <p className="text-[16px]">
                Create teams to collaborate on designs
              </p>
            </div>
          </div>
        </div>

        {/* CARD-3 */}
        <div className="w-[378px] rounded-xl border border-[#F7C7D2] px-6 pt-7  pb-10  bg-white">
          {/* title */}
          <h3 className="text-[22px] font-bold text-[#191D23]">Enterprise</h3>

          <p className="text-[#64748B] text-[16px] mt-2">
            Ideal for businesses who need personalized services and security for
            large teams.
          </p>

          {/* price */}
          <h1 className="text-[56px] font-semibold mt-6 text-[#191D23]">
            $100 <span className="text-[16px] text-[#4B5768]">/ Month</span>
          </h1>

          {/* button */}
          <button className="w-full text-[16px] mt-6 border border-text text-text py-2.5 rounded-md font-medium hover:bg-text hover:text-white transition">
            Get Started Now
          </button>

          {/* features */}
          <div className="mt-7 space-y-4 text-sm">
            {/* active */}
            <div className="flex items-center gap-3">
              <div className="bg-[#FAC4D2] p-1 rounded-full">
                <Check size={14} className="text-text" />
              </div>
              <p className="text-[#191D23] text-[16px] font-medium">
                20,000+ of PNG & SVG graphics
              </p>
            </div>

            <div className="flex items-center gap-3">
              <div className="bg-[#FAC4D2] p-1 rounded-full">
                <Check size={14} className="text-text" />
              </div>
              <p className="text-[#191D23] text-[16px] font-medium">
                Access to 100 million stock images
              </p>
            </div>

            {/* disabled */}
            <div className="flex items-center gap-3">
              <div className="bg-gray-200 p-1 rounded-full">
                <X size={14} className="text-gray-500" />
              </div>
              <p className="text-[#A0ABBB] text-[16px]">
                Upload custom icons and fonts
              </p>
            </div>

            <div className="flex items-center gap-3">
              <div className="bg-gray-200 p-1 rounded-full">
                <X size={14} className="text-gray-500" />
              </div>
              <p className="text-[#A0ABBB] text-[16px]">Unlimited Sharing</p>
            </div>

            <div className="flex items-center gap-3">
              <div className="bg-gray-200 p-1 rounded-full">
                <X size={14} className="text-gray-500" />
              </div>
              <p className="text-[#A0ABBB] text-[16px]">
                Upload graphics & video in up to 4k
              </p>
            </div>

            <div className="flex items-center gap-3">
              <div className="bg-gray-200 p-1 rounded-full">
                <X size={14} className="text-gray-500" />
              </div>
              <p className="text-[#A0ABBB] text-[16px]">Unlimited Projects</p>
            </div>

            <div className="flex items-center gap-3">
              <div className="bg-gray-200 p-1 rounded-full">
                <X size={14} className="text-gray-500" />
              </div>
              <p className="text-[#A0ABBB] text-[16px]">
                Instant Access to our design system
              </p>
            </div>

            <div className="flex items-center gap-3">
              <div className="bg-gray-200 p-1 rounded-full">
                <X size={14} className="text-gray-500" />
              </div>
              <p className="text-[#A0ABBB] text-[16px]">
                Create teams to collaborate on designs
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* TOOLS */}
      <div className="tools">
        <h1 className="font-bold text-[32px] text-center pt-18">
          Our <span className="text-text ">Tools</span>{" "}
        </h1>
        <p className="font-medium text-[14px] px-[500px] text-wrap text-center pt-5">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, 
            quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. </p>
      </div>
    </>
  );
};

export default Packagespage;
