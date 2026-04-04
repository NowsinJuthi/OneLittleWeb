import React from "react";

const Servicepage = () => {
  return (
    <div>
      <div className="main">
        {/* Title */}
        <div className="title font-bold text-[24px] sm:text-[28px] md:text-[32px] text-center mt-12 sm:mt-16 md:mt-20">
          <p>
            <span className="text-black">Our</span>{" "}
            <span className="text-text">Service</span>
          </p>
        </div>

        {/* Description */}
        <div className="px-4 sm:px-10 md:px-20 lg:px-[580px] text-center pt-2 sm:pt-3 text-[12px] sm:text-[13px] md:text-[14px] font-medium mx-auto">
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
            ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
            aliquip ex ea commodo consequat.
          </p>
        </div>

        {/* Cards */}
        <div className="card grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 px-4 sm:px-6 md:px-20 lg:px-40 py-8 sm:py-12 gap-6 sm:gap-8">
          {/* Card 1 */}
          <div className="Manage-Property w-full h-full pt-8 px-6 sm:px-10 rounded-[13px] shadow-[0px_4px_90.3px_0px_#D7CDCF78]">
            <img
              className="h-30 mx-auto sm:mx-0"
              src="/images/Manage Property.png"
              alt=""
            />
            <h1 className="w-[203px] h-[60px] font-bold text-[24px] mt-4 mx-auto sm:mx-0 text-center sm:text-left">
              Manage Property Listings
            </h1>
            <p className="text-[14px] w-[300px] font-medium pt-7 pb-8 text-wrap mx-auto sm:mx-0 text-center sm:text-left">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>
            <button className="border py-1.5 px-5 rounded-[44px] text-text mb-10 mx-auto sm:mx-0 block">
              Read More
            </button>
          </div>

          {/* Card 2 */}
          <div className="Manage-Customer w-full h-full pt-8 px-6 sm:px-10 border border-[#FAC4D2] rounded-[13px]">
            <img
              className="h-30 mx-auto sm:mx-0"
              src="/images/Manage Customer.png"
              alt=""
            />
            <h1 className="w-[215px] h-[60px] font-bold text-[24px] mt-4 mx-auto sm:mx-0 text-center sm:text-left">
              Manage Customer Bookings
            </h1>
            <p className="text-[14px] w-[300px] font-medium pt-7 pb-8 text-wrap mx-auto sm:mx-0 text-center sm:text-left">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>
            <button className="border py-1.5 px-5 rounded-[44px] text-text mb-10 mx-auto sm:mx-0 block">
              Read More
            </button>
          </div>

          {/* Card 3 */}
          <div className="Schedule-House w-full h-full pt-8 px-6 sm:px-10 border border-[#FAC4D2] rounded-[13px]">
            <img
              className="h-30 mx-auto sm:mx-0"
              src="/images/Schedule House.png"
              alt=""
            />
            <h1 className="w-[203px] h-[60px] font-bold text-[24px] mt-4 mx-auto sm:mx-0 text-center sm:text-left">
              Schedule House Cleaning
            </h1>
            <p className="text-[14px] w-[300px] font-medium pt-7 pb-8 text-wrap mx-auto sm:mx-0 text-center sm:text-left">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>
            <button className="border py-1.5 px-5 rounded-[44px] text-text mb-10 mx-auto sm:mx-0 block">
              Read More
            </button>
          </div>

          {/* Card 4 */}
          <div className="Monitor-Guest w-full h-full pt-8 px-6 sm:px-10 border border-[#FAC4D2] rounded-[13px]">
            <img
              className="h-30 mx-auto sm:mx-0"
              src="/images/Monitor Guest.png"
              alt=""
            />
            <h1 className="w-[203px] h-[60px] font-bold text-[24px] mt-4 mx-auto sm:mx-0 text-center sm:text-left">
              Monitor Guest Reviews
            </h1>
            <p className="text-[14px] w-[300px] font-medium pt-7 pb-8 text-wrap mx-auto sm:mx-0 text-center sm:text-left">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>
            <button className="border py-1.5 px-5 rounded-[44px] text-text mb-10 mx-auto sm:mx-0 block">
              Read More
            </button>
          </div>

          {/* Card 5 */}
          <div className="Track-Report w-full h-full pt-8 px-6 sm:px-10 border border-[#FAC4D2] rounded-[13px]">
            <img
              className="h-30 mx-auto sm:mx-0"
              src="/images/Track & Report.png"
              alt=""
            />
            <h1 className="w-[203px] h-[60px] font-bold text-[24px] mt-4 mx-auto sm:mx-0 text-center sm:text-left">
              Track & Report Expenses
            </h1>
            <p className="text-[14px] w-[300px] font-medium pt-7 pb-8 text-wrap mx-auto sm:mx-0 text-center sm:text-left">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>
            <button className="border py-1.5 px-5 rounded-[44px] text-text mb-10 mx-auto sm:mx-0 block">
              Read More
            </button>
          </div>

          {/* Card 6 */}
          <div className="Guest-Inquiry w-full h-full pt-8 px-6 sm:px-10 border border-[#FAC4D2] rounded-[13px]">
            <img
              className="h-30 mx-auto sm:mx-0"
              src="/images/Guest Inquiry.png"
              alt=""
            />
            <h1 className="w-[203px] h-[60px] font-bold text-[24px] mt-4 mx-auto sm:mx-0 text-center sm:text-left">
              Guest Inquiry & Support
            </h1>
            <p className="text-[14px] w-[300px] font-medium pt-7 pb-8 text-wrap mx-auto sm:mx-0 text-center sm:text-left">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>
            <button className="border py-1.5 px-5 rounded-[44px] text-text mb-10 mx-auto sm:mx-0 block">
              Read More
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Servicepage;