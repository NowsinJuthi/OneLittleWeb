"use client";

import React from "react";
import { UserPlus, Users, Headphones } from "lucide-react";

const GettingStartedpage = () => {
  return (
    <section className="py-20">
      <div className="max-w-6xl mx-auto px-6">
        {/* heading */}
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold">
            Getting Started is <span className="text-text">Easy</span>
          </h2>

          <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>
        </div>

        {/* cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-12 text-center">
          {/* item 1 */}
          <div>
            <div className="relative bg-white border border-[#FDEBF0] rounded-xl">
              <div className="absolute -top-6 -left-3 w-[76px] h-[76px] rounded-full border-4 border-[#ED3C6A] flex items-center justify-center bg-white font-semibold text-lg">
                01
              </div>

              <img
                className="text-center pl-32 py-18 w-60"
                src="/images/user.png"
                alt=""
              />
            </div>

            <h3 className="mt-6 font-semibold text-lg">
              Add requirements <br /> & sign up today
            </h3>
          </div>

          {/* item 2 */}
          <div>
            <div className="relative bg-white border border-[#FDEBF0] rounded-xl">
              <div className="absolute -top-6 -left-3 w-[76px] h-[76px] rounded-full border-4 border-[#ED3C6A] flex items-center justify-center bg-white font-semibold text-lg">
                02
              </div>

              <img
                className="text-center pl-32 py-[57px] w-60"
                src="/images/users.png"
                alt=""
              />
            </div>

            <h3 className="mt-6 font-semibold text-lg">
              Connect with your CSM & <br /> onboarding team
            </h3>
          </div>

          {/* item 3 */}
          <div>
            <div className="relative bg-white border border-[#FDEBF0] rounded-xl">
              <div className="absolute -top-6 -left-3 w-[76px] h-[76px] rounded-full border-4 border-[#ED3C6A] flex items-center justify-center bg-white font-semibold text-lg">
                03
              </div>

              <img
                className="text-center pl-32 py-[71px] w-60"
                src="/images/headphones.png"
                alt=""
              />
            </div>

            <h3 className="mt-6 font-semibold text-lg">
              Meet your STR <br /> Assistant next week
            </h3>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GettingStartedpage;