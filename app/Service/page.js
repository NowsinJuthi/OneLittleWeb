import React from "react";

const Servicepage = () => {
  return (
    <div>
      <div className="main">
        <div className="title font-bold text-[32px] text-center mt-10">
          <p>
            <span className="text-black">Our</span>{" "}
            <span className="text-text">Service</span>
          </p>
        </div>

        <div className="px-[580px] text-center pt-3 text-[14px] font-medium">
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
            ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
            aliquip ex ea commodo consequat.
          </p>
        </div>

        <div className="card grid grid-cols-3 px-40 py-18 gap-8 ">

          <div className="Manage-Property w-full h-full pt-8 px-10 rounded-[13px] shadow-[0px_4px_90.3px_0px_#D7CDCF78]">
            <img className="h-30" src="/images/Manage Property.png" alt="" />
            <h1 className="w-[203px] h-[60px] font-bold text-[24px] ">Manage Property Listings</h1>
            <p className="text-[14px] w-[300px] font-medium pt-7 pb-8 text-wrap">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua.{" "}
            </p>
            <button className="border ml-3 py-1.5 px-5 rounded-[44px] text-text mb-10">
                Read More
            </button>
          </div>

          <div className="Manage-Customer w-full h-[400px] h-full pt-8 px-10 border border-[#FAC4D2] rounded-[13px]">
            <img className="h-30" src="/images/Manage Customer.png" alt="" />
             <h1 className="w-[215px] h-[60px] font-bold text-[24px] ">Manage Customer Bookings</h1>
            <p className="text-[14px] w-[300px] font-medium pt-7 pb-8 text-wrap">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua.{" "}
            </p>
            <button className="border ml-3 py-1.5 px-5 rounded-[44px] text-text mb-10">
                Read More
            </button>
          </div>

          <div className="Schedule-House w-full h-[400px] h-full pt-8 px-10 border border-[#FAC4D2] rounded-[13px]">
            <img className="h-30" src="/images/Schedule House.png" alt="" />
             <h1 className="w-[203px] h-[60px] font-bold text-[24px] ">Schedule House Cleaning</h1>
            <p className="text-[14px] w-[300px] font-medium pt-7 pb-8 text-wrap">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua.{" "}
            </p>
            <button className="border ml-3 py-1.5 px-5 rounded-[44px] text-text mb-10">
                Read More
            </button>
          </div>

          <div className="Monitor-Guest w-full h-[400px] h-full pt-8 px-10 border border-[#FAC4D2] rounded-[13px]">
            <img className="h-30" src="/images/Monitor Guest.png" alt="" />
             <h1 className="w-[203px] h-[60px] font-bold text-[24px] ">Monitor Guest Reviews</h1>
            <p className="text-[14px] w-[300px] font-medium pt-7 pb-8 text-wrap">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua.{" "}
            </p>
            <button className="border ml-3 py-1.5 px-5 rounded-[44px] text-text mb-10">
                Read More
            </button>
          </div>

          <div className="Track-Report w-full h-[400px] h-full pt-8 px-10 border border-[#FAC4D2] rounded-[13px]">
            <img className="h-30" src="/images/Track & Report.png" alt="" />
             <h1 className="w-[203px] h-[60px] font-bold text-[24px] ">Track & Report Expenses</h1>
            <p className="text-[14px] w-[300px] font-medium pt-7 pb-8 text-wrap">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua.{" "}
            </p>
            <button className="border ml-3 py-1.5 px-5 rounded-[44px] text-text mb-10">
                Read More
            </button>
          </div>

          <div className="Guest-Inquiry w-full h-[400px] h-full pt-8 px-10 border border-[#FAC4D2] rounded-[13px]">
            <img className="h-30" src="/images/Guest Inquiry.png" alt="" />
             <h1 className="w-[203px] h-[60px] font-bold text-[24px] ">Guest Inquiry & Support</h1>
            <p className="text-[14px] w-[300px] font-medium pt-7 pb-8 text-wrap">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua.{" "}
            </p>
            <button className="border ml-3 py-1.5 px-5 rounded-[44px] text-text mb-10">
                Read More
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Servicepage;
