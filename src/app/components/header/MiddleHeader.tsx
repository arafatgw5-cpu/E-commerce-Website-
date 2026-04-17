"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { UserRound, Heart, ShoppingBag } from "lucide-react";
import SearchInput from "./SearchInput";

const HeaderMain = () => {
  return (
    <header className="w-full bg-[#e9e9e9]">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
        <div className="flex flex-col gap-4 py-4 lg:flex-row lg:items-center lg:gap-8">
          {/* Logo */}
          <div className="flex justify-between lg:block">
            <Link href="/" className="shrink-0">
              <Image
                src="https://shofy.botble.com/storage/main/general/logo.png"
                alt="Shofy Logo"
                width={140}
                height={40}
                className="h-8 w-auto object-contain sm:h-9"
                priority
              />
            </Link>

            {/* Mobile icons */}
            <div className="flex items-center gap-4 lg:hidden">
              <Link href="/wishlist" className="relative shrink-0">
                <Heart size={24} strokeWidth={1.8} className="text-[#111827]" />
                <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#1d4ed8] px-1 text-[11px] font-semibold text-white">
                  0
                </span>
              </Link>

              <Link href="/cart" className="relative shrink-0">
                <ShoppingBag
                  size={24}
                  strokeWidth={1.8}
                  className="text-[#111827]"
                />
                <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#1d4ed8] px-1 text-[11px] font-semibold text-white">
                  1
                </span>
              </Link>
            </div>
          </div>

          {/* Search */}
          <div className="w-full lg:flex-1">
            <SearchInput className="w-full max-w-full" />
          </div>

          {/* Right Side Desktop */}
          <div className="hidden items-center gap-6 lg:flex">
            <Link href="/signin" className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#1f2937]">
                <UserRound size={20} className="text-[#1f2937]" />
              </div>

              <div className="leading-tight">
                <p className="text-[14px] text-[#111827]">Hello, Guests</p>
                <span className="block text-[16px] font-medium text-[#111827] transition hover:text-blue-600">
                  Login / Register
                </span>
              </div>
            </Link>

            <Link href="/wishlist" className="relative shrink-0">
              <Heart size={25} strokeWidth={1.8} className="text-[#111827]" />
              <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#1d4ed8] px-1 text-[11px] font-semibold text-white">
                0
              </span>
            </Link>

            <Link href="/cart" className="relative shrink-0">
              <ShoppingBag
                size={25}
                strokeWidth={1.8}
                className="text-[#111827]"
              />
              <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#1d4ed8] px-1 text-[11px] font-semibold text-white">
                1
              </span>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};

export default HeaderMain;
