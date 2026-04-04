import React from "react";

const Pricingpage = () => {
  return (
    <div className="py-12 sm:py-16">
      <div className="text-center max-w-2xl mx-auto px-4 sm:px-6">
        {/* HEADER */}
        <h1 className="text-3xl sm:text-4xl font-bold">
          Airbnb Assistant <span className="text-text">Pricing</span>
        </h1>

        <h3 className="text-base sm:text-lg font-normal pt-2 sm:pt-3 text-gray-600">
          Choose a plan that’s right for you
        </h3>

        {/* TOGGLER */}
        <div className="relative flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 pt-6 sm:pt-8">
          <h4 className="text-gray-600">Pay Monthly</h4>

          <div className="w-12 h-6">
            <img
              src="/images/switch.png"
              alt="switch"
              className="w-full h-full object-contain"
            />
          </div>

          <h4 className="text-gray-600">Pay Yearly</h4>

          {/* Arrow + Save text below Pay Yearly */}
          <div className="flex flex-col items-center sm:absolute sm:top-full sm:-translate-y-1 sm:right-0">
            <img
              src="/images/arrow.png"
              alt="arrow"
              className="w-20 sm:w-28"
            />
            <p className="text-text text-[14px] sm:text-[16px] md:text-[18px] font-medium mt-1 ml-50">
              Save 25%
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Pricingpage;