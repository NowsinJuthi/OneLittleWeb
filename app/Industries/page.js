import React from "react";

const Industriespage = () => {
  return (
    <div>
      <div className="main">
        <div className="text">
          <p className="font-semibold text-[20px] text-center pt-8">
            Trusted by leaders in 50+ industries
          </p>
        </div>

        <div className="logo grid grid-cols-7 justify-center items-center gap-35 py-2 px-25 bg-[#F6F6F6] mt-5">
          <img
            className="w-30"
            src="/images/Industries1.png"
            alt="Industry 1"
          />
          <img
            className="w-[200px] h-[32px]"
            src="/images/Industries2.png"
            alt="Industry 2"
          />
          <img
            className="w-[140px] h-[38px]"
            src="/images/Industries3.png"
            alt="Industry 3"
          />
          <img
            className="w-[178.76px] h-[30px]"
            src="/images/Industries4.png"
            alt="Industry 4"
          />
          <img
            className="w-[82.11px] h-[41.83px]"
            src="/images/Industries5.png"
            alt="Industry 5"
          />
          <img
            className="w-[195px] h-[30px]"
            src="/images/Industries6.png"
            alt="Industry 5"
          />
          <img
            className="text-black w-[70px] h-[65px]"
            src="/images/Industries7.png"
            alt="Industry 5"
          />
        </div>
      </div>
    </div>
  );
};

export default Industriespage;
