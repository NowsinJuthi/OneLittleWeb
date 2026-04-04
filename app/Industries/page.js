import React from "react";

const Industriespage = () => {
  return (
    <div>
      <div className="main">
        <div className="text">
          <p className="font-semibold text-[16px] sm:text-[18px] md:text-[20px] text-center pt-10 sm:pt-12 md:pt-15">
            Trusted by leaders in 50+ industries
          </p>
        </div>

        <div className="logo grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-7 justify-center items-center gap-6 sm:gap-10 md:gap-16 lg:gap-20 py-4 px-4 sm:px-10 md:px-20 lg:px-25 bg-[#F6F6F6] mt-5">
          <img
            className="w-20 sm:w-24 md:w-30 mx-auto"
            src="/images/Industries1.png"
            alt="Industry 1"
          />
          <img
            className="w-[120px] sm:w-[150px] md:w-[200px] h-auto mx-auto"
            src="/images/Industries2.png"
            alt="Industry 2"
          />
          <img
            className="w-[100px] sm:w-[120px] md:w-[140px] h-auto mx-auto"
            src="/images/Industries3.png"
            alt="Industry 3"
          />
          <img
            className="w-[120px] sm:w-[150px] md:w-[178px] h-auto mx-auto"
            src="/images/Industries4.png"
            alt="Industry 4"
          />
          <img
            className="w-[60px] sm:w-[70px] md:w-[82px] h-auto mx-auto"
            src="/images/Industries5.png"
            alt="Industry 5"
          />
          <img
            className="w-[130px] sm:w-[160px] md:w-[195px] h-auto mx-auto"
            src="/images/Industries6.png"
            alt="Industry 6"
          />
          <img
            className="w-[50px] sm:w-[60px] md:w-[70px] h-auto mx-auto"
            src="/images/Industries7.png"
            alt="Industry 7"
          />
        </div>
      </div>
    </div>
  );
};

export default Industriespage;