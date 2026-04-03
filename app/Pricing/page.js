import React from "react";

const Pricingpage = () => {
  return (
    <div className="py-16">
      <div className="text-center max-w-2xl mx-auto">
        {/* HEADER */}
        <h1 className="text-4xl font-bold">
          Airbnb Assistant <span className="text-text">Pricing</span>
        </h1>

        <h3 className="text-lg font-normal pt-3 text-gray-600">
          Choose a plan that’s right for you
        </h3>

        {/* TOGGLR */}
        <div className="relative flex items-center justify-center gap-4 pt-8">
          <h4 className="text-gray-600">Pay Monthly</h4>

          <div className="w-12 h-6">
            <img
              src="/images/switch.png"
              alt="switch"
              className="w-full h-full object-contain"
            />
          </div>

          <h4 className="text-gray-600">Pay Yearly</h4>

          {/* Arrow + Save text */}
          <div className="absolute -right-120 top-10 flex w-full">
            <img src="/images/arrow.png" alt="arrow" className="w-28" />
            <p className="absolute text-text text-[18px] font-medium top-10 left-30">
              Save 25%
            </p>
          </div>
        </div>

        
      </div>
    </div>
  );
};

export default Pricingpage;
