import React from "react";
import { FaTwitter, FaFacebookF, FaInstagram, FaGithub } from "react-icons/fa";

const Footerpage = () => {
  return (
    <footer className="border-t border-gray-300">
      <div className="px-4 sm:px-6 md:px-12 lg:px-30 grid grid-cols-1 md:grid-cols-12 gap-10 pt-10 sm:pt-12 pb-5">
        {/* Logo & Description */}
        <div className="md:col-span-4 flex flex-col gap-6">
          <img
            src="/images/google.png"
            alt="Logo"
            className="w-[106px] h-[38px] mx-auto md:mx-0"
          />
          <p className="font-jakarta text-[12px] sm:text-[14px] md:text-[14px] leading-[18px] sm:leading-[22px] md:leading-[22px] text-gray-700 max-w-sm mx-auto md:mx-0">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam
            dictum aliquet accumsan porta lectus ridiculus in mattis. Netus
            sodales in volutpat ullamcorper amet adipiscing fermentum.
          </p>

          {/* Social Icons */}
          <div className="flex justify-center md:justify-start space-x-4 mt-4 text-gray-600">
            <FaTwitter className="hover:text-blue-400 cursor-pointer transition" />
            <FaFacebookF className="hover:text-blue-600 cursor-pointer transition" />
            <FaInstagram className="hover:text-pink-500 cursor-pointer transition" />
            <FaGithub className="hover:text-gray-800 cursor-pointer transition" />
          </div>
        </div>

        {/* Footer Links */}
        <div className="md:col-span-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-8 md:mt-0 text-center sm:text-left">
          <div>
            <h3 className="font-dm font-bold text-[16px] sm:text-[18px] mb-4">Company</h3>
            <ul className="space-y-2 text-gray-600 font-jakarta text-[12px] sm:text-[14px]">
              <li className="hover:text-gray-900 cursor-pointer">About</li>
              <li className="hover:text-gray-900 cursor-pointer">Features</li>
              <li className="hover:text-gray-900 cursor-pointer">Works</li>
              <li className="hover:text-gray-900 cursor-pointer">Career</li>
            </ul>
          </div>
          <div>
            <h3 className="font-dm font-bold text-[16px] sm:text-[18px] mb-4">Help</h3>
            <ul className="space-y-2 text-gray-600 font-jakarta text-[12px] sm:text-[14px]">
              <li className="hover:text-gray-900 cursor-pointer">Customer Support</li>
              <li className="hover:text-gray-900 cursor-pointer">Delivery Details</li>
              <li className="hover:text-gray-900 cursor-pointer">Terms & Conditions</li>
              <li className="hover:text-gray-900 cursor-pointer">Privacy Policy</li>
            </ul>
          </div>
          <div>
            <h3 className="font-dm font-bold text-[16px] sm:text-[18px] mb-4">Resources</h3>
            <ul className="space-y-2 text-gray-600 font-jakarta text-[12px] sm:text-[14px]">
              <li className="hover:text-gray-900 cursor-pointer">Free eBooks</li>
              <li className="hover:text-gray-900 cursor-pointer">Development Tutorial</li>
              <li className="hover:text-gray-900 cursor-pointer">How to - Blog</li>
              <li className="hover:text-gray-900 cursor-pointer">Youtube Playlist</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="mt-12 border-t bg-[#230B41] py-6 text-center text-white font-Poppins text-[12px] sm:text-[14px]">
        © 2024, All Rights Reserved by XYz
      </div>
    </footer>
  );
};

export default Footerpage;