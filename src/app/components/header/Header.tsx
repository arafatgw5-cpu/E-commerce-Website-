"use client";

import React, { useState } from "react";
import { Truck, ChevronDown } from "lucide-react";

const Header = () => {
  const [langOpen, setLangOpen] = useState(false);
  const [currencyOpen, setCurrencyOpen] = useState(false);

  return (
    <div className="w-full bg-[#04111D] border-b border-white">
      <div className="relative mx-auto flex flex-col md:flex-row items-center justify-between px-4 md:px-8 py-2 text-[13px] font-semibold text-white">
        {/* Left */}
        <div className="flex items-center gap-2">
          <Truck size={14} className="text-[#F5A623]" />
          <span>FREE Express Shipping On Orders $1000+</span>
        </div>

        {/* Center */}
        <div className="hidden md:block absolute left-1/2 -translate-x-1/2">
          GET THE SOURCE CODE NOW
        </div>

        {/* Right */}
        <div className="flex items-center gap-3 mt-2 md:mt-0">
          {/* Language */}
          <div className="relative">
            <button
              onClick={() => setLangOpen(!langOpen)}
              className="flex items-center gap-1 px-3"
            >
              US English <ChevronDown size={14} />
            </button>

            {langOpen && (
              <div className="absolute right-0 mt-2 w-36 bg-white text-black rounded-lg shadow-lg overflow-hidden">
                <p className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
                  English
                </p>
                <p className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
                  বাংলা
                </p>
                <p className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
                  Hindi
                </p>
                <p className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
                  Arabic
                </p>
              </div>
            )}
          </div>

          <div className="h-5 w-px bg-white/70" />

          {/* Currency */}
          <div className="relative">
            <button
              onClick={() => setCurrencyOpen(!currencyOpen)}
              className="flex items-center gap-1 px-3"
            >
              $ USD <ChevronDown size={14} />
            </button>

            {currencyOpen && (
              <div className="absolute right-0 mt-2 w-28 bg-white text-black rounded-lg shadow-lg overflow-hidden">
                <p className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
                  $ USD
                </p>
                <p className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
                  ৳ BDT
                </p>
                <p className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
                  ₹ INR
                </p>
                <p className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
                  € EUR
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
