import React from "react";
import {
  FaPhoneAlt,
  FaEnvelope,
} from "react-icons/fa";
import FourCards from "./FourCards";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
  <>
  <FourCards/>
    <footer className="bg-black/95 text-white py-12 font-[Josefin Sans] w-full mt-auto">
      <div className="flex flex-wrap justify-between gap-8 px-6 sm:px-12 md:px-16 lg:px-20 max-w-[1400px] mx-auto">

        {/* Column 1: Social + Contact */}
        <div className="flex-1 min-w-[250px]">
          <h4 className="text-[17px] font-semibold mb-5 uppercase">
          KRIZIANO
          </h4>
           <p className="text-[15px] flex items-center gap-2 mb-2">
               Razen & co
            </p>
           <p className="text-[15px] flex items-center gap-2 mb-2">
              <FaPhoneAlt className="text-[14px]" /> +91 7864538902
            </p>
            <p className="text-[15px] flex items-center gap-2">
              <FaEnvelope className="text-[14px]" /> Krizianoclothing@gmail.com
            </p>
        </div>

        {/* Column 2: Tips & Guides */}
        <div className="flex flex-col min-w-[250px]">
          <h4 className="text-[17px] font-semibold mb-5 uppercase">
            Company Info
          </h4>
          <Link to={"/about"} className="text-[15px] mb-2 text-[#f1f1f1] cursor-pointer hover:underline">
            About Us
          </Link>
          <Link to={"/faq"} className="text-[15px] mb-2 text-[#f1f1f1] cursor-pointer hover:underline">
           FAQ’s
          </Link>
          <Link to={"/customer"} className="text-[15px] mb-2 text-[#f1f1f1] cursor-pointer hover:underline">
          Customer Care
          </Link>
        </div>

        {/* Column 3: Eyewear */}
        <div className="flex flex-col min-w-[250px]">
          <h4 className="text-[17px] font-semibold mb-5 uppercase">
           Legal and Delivery Info
          </h4>
          <Link to={"/delivery"} className="text-[15px] mb-2 text-[#f1f1f1] cursor-pointer hover:underline">
          Delivery Information
          </Link>
          <Link to={"/return"} className="text-[15px] mb-2 text-[#f1f1f1] cursor-pointer hover:underline">
           Refund and Return Policy
          </Link>
          <Link to={"/terms"} className="text-[15px] mb-2 text-[#f1f1f1] cursor-pointer hover:underline">
           Term’s and Condition
          </Link>
          <Link to={"/privacy"} className="text-[15px] mb-2 text-[#f1f1f1] cursor-pointer hover:underline">
           Privacy Policy
          </Link>
        </div>

         <div>
          <h4 className="uppercase font-semibold mb-2">Contact</h4>
          <input
            type="email"
            placeholder="Enter Email Address"
            className="w-full border border-[#9C6B4F] rounded px-3 py-2 mb-2 text-sm outline-none"
          />
          <button className="bg-[#9C6B4F] text-white text-sm px-4 py-2 rounded hover:bg-[#81553c]">
            Subscribe
          </button>
          <p className="mt-1 text-xs text-gray-600">We never spam you!</p>
        </div>

      </div>
    </footer>
    </>
  );
};

export default Footer;
