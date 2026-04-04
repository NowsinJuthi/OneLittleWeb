import React from "react";
import { Minus, Plus } from "lucide-react";

const Questionpage = () => {
  return (
    <div className="min-h-screen py-16 px-4 sm:px-6 md:px-12">
      {/* Main Box */}
      <div className="max-w-5xl mx-auto bg-[#F9FAFB] rounded-2xl px-5 sm:px-8 md:px-10 py-10 md:py-12">
        {/* Header */}
        <h1 className="text-[36px]  sm:text-3xl md:text-4xl font-semibold text-center">
          Frequently asked <span className="text-text">questions</span>
        </h1>
        <p className="font-dmsans text-[14px] sm:text-[16px] md:text-[18px] leading-[22px] sm:leading-[26px] md:leading-[30px] text-center font-normal pt-5 max-w-3xl mx-auto">
          Everything you need to know about the product and billing.
        </p>

        {/* FAQ List */}
        <div className="divide-y divide-[#BF214A]/28 pt-10 md:pt-14 space-y-5">
          {/* Item 1 */}
          <div className="py-5">
            <div className="flex justify-between items-start gap-4">
              <span className="text-black font-bold text-[14px] sm:text-[16px] md:text-[18px]">
                Is there a free trial available?
              </span>
              <Minus
                size={22}
                className="text-text border-2 rounded-full p-1 shrink-0"
              />
            </div>

            <p className="text-[12px] sm:text-[14px] md:text-[16px] text-[#606060] leading-[20px] sm:leading-[24px] md:leading-[28px] pt-2">
              Yes, you can try us for free for 30 days. If you want, we’ll
              provide you with a free, personalized 30-minute onboarding call to
              get you up and running as soon as possible.
            </p>
          </div>

          {/* Other Items */}
          {[
            "Can I change my plan later?",
            "What is your cancellation policy?",
            "Can other info be added to an invoice?",
            "How does billing work?",
            "How do I change my account email?"
          ].map((question, index) => (
            <div
              key={index}
              className="py-5 flex justify-between items-center gap-4"
            >
              <span className="text-black font-bold text-[14px] sm:text-[16px] md:text-[18px]">
                {question}
              </span>
              <Plus
                size={22}
                className="text-text border-2 rounded-full p-1 shrink-0"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="text-center mt-10 md:mt-14 bg-[#F9FAFB] rounded-2xl max-w-5xl mx-auto py-8 md:py-10 px-4 sm:px-6">
        <div className="flex justify-center -space-x-3 mb-4">
          <img
            src="/images/boy.png"
            alt=""
            className="w-10 h-10 sm:w-12 sm:h-12 bg-[#ABB677] rounded-full border-2 border-white"
          />
          <img
            src="/images/girl2.png"
            alt=""
            className="w-12 h-12 sm:w-14 sm:h-14 -mt-1 z-10 bg-[#C7B9DA] rounded-full border-2 border-white"
          />
          <img
            src="/images/girl1.png"
            alt=""
            className="w-10 h-10 sm:w-12 sm:h-12 bg-[#D9B9BB] rounded-full border-2 border-white"
          />
        </div>

        <h3 className="text-base sm:text-lg font-bold">
          Still have Questions?
        </h3>
        <p className="text-[#9C9C9C] mt-1 text-sm sm:text-base ">
          Can’t find the answer you’re looking for? Please chat to our
          friendly team.
        </p>

        <button className="mt-5 bg-text text-white px-5 sm:px-6 py-2 rounded-lg shadow text-sm sm:text-base">
          Get in touch
        </button>
      </div>
    </div>
  );
};

export default Questionpage;