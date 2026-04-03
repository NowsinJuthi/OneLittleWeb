import React from "react";
import { Minus, Plus } from "lucide-react";

const Questionpage = () => {
  return (
    <div className="bg-white min-h-screen flex justify-center items-start py-20">
      <div className="w-full max-w-4xl bg-[#F9FAFB] rounded-2xl px-10 py-12">
        {/* Header */}
        <h1 className="text-3xl md:text-4xl font-semibold text-center">
          Frequently asked <span className="text-text">questions</span>
        </h1>
        <p className="text-center text-gray-500 mt-3 mb-10 text-lg">
          Everything you need to know about the product and billing.
        </p>

        {/* FAQ List */}
        <div className="divide-y text-[#BF214A]/28">
          {/* Item 1 */}
          <div className="py-5">
            <div className="flex justify-between items-start">
              <span className="text-black font-bold text-[18px]">
                Is there a free trial available?
              </span>
              <Minus
                size={25}
                className="text-text border-2 rounded-full p-1"
              />
            </div>

            <p className="text-[16px] font-regular text-[#606060] leading-[28px]">
              Yes, you can try us for free for 30 days. If you want, we’ll
              provide you with a free, personalized 30-minute onboarding call to
              get you up and running as soon as possible.
            </p>
          </div>
          {/* Item 2 */}
          <div className="py-5 flex justify-between items-center">
            <span className="text-black font-bold text-[18px]">
              Can I change my plan later?
            </span>
            <Plus size={25} className="text-text border-2 rounded-full p-1" />
          </div>

          {/* Item 3 */}
          <div className="py-5 flex justify-between items-center">
            <span className="text-black font-bold text-[18px]">
              What is your cancellation policy?
            </span>
            <Plus size={25} className="text-text border-2 rounded-full p-1" />
          </div>

          {/* Item 4 */}
          <div className="py-5 flex justify-between items-center">
            <span className="text-black font-bold text-[18px]">
              Can other info be added to an invoice?
            </span>
            <Plus size={25} className="text-text border-2 rounded-full p-1" />
          </div>

          {/* Item 5 */}
          <div className="py-5 flex justify-between items-center">
            <span className="text-black font-bold text-[18px]">
              How does billing work?
            </span>
            <Plus size={25} className="text-text border-2 rounded-full p-1" />
          </div>

          {/* Item 6 */}
          <div className="py-5 flex justify-between items-center">
            <span className="text-black font-bold text-[18px]">
              How do I change my account email?
            </span>
            <Plus size={25} className="text-text border-2 rounded-full p-1" />
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-14">
          <div className="flex justify-center -space-x-3 mb-4">
            <img
              src="/images/boy.png"
              alt=""
              className="w-[48px] h-[48px] bg-[#ABB677] rounded-full border-2 border-white"
            />
            <img
              src="/images/girl2.png"
              alt=""
              className="w-[56px] h-[56px] -mt-1 z-10 bg-[#C7B9DA] rounded-full border-2 border-white"
            />
            <img
              src="/images/girl1.png"
              alt=""
              className="w-[48px] h-[48px] bg-[#D9B9BB] rounded-full border-2 border-white"
            />
          </div>

          <h3 className="text-lg font-semibold">Still have Questions?</h3>
          <p className="text-gray-500 mt-1">
            Can’t find the answer you’re looking for? Please chat to our
            friendly team.
          </p>

          <button className="mt-5 bg-text text-white px-6 py-2 rounded-lg shadow">
            Get in touch
          </button>
        </div>
      </div>
    </div>
  );
};

export default Questionpage;
