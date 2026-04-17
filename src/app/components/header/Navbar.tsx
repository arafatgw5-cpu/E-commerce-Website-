"use client";

import Link from "next/link";
import React, { useState } from "react";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="w-full border-y border-gray-200 bg-white">
      <div className="mx-auto flex max-w-[1280px] items-center justify-between px-6 py-3">
        {/* Mobile Menu Button */}
        <button className="md:hidden" onClick={() => setOpen(!open)}>
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Menu (Desktop) */}
        <ul className="hidden items-center gap-8 text-[15px] font-medium text-gray-800 md:flex">
          <li>
            <Link href="/" className="hover:text-blue-600">
              Home
            </Link>
          </li>

          <li>
            <Link href="/products" className="hover:text-blue-600">
              Products
            </Link>
          </li>

          <li>
            <Link href="/categories" className="hover:text-blue-600">
              Categories
            </Link>
          </li>

          <li>
            <Link href="/offers" className="hover:text-blue-600">
              Offers
            </Link>
          </li>

          <li>
            <Link href="/compare" className="hover:text-blue-600">
              Compare
            </Link>
          </li>

          <li>
            <Link href="/signin" className="hover:text-blue-600">
              Login
            </Link>
          </li>
        </ul>

        {/* Hotline (Desktop only) */}
        <div className="hidden text-[14px] font-medium text-gray-700 md:block">
          <span className="text-gray-500">Hotline:</span>{" "}
          <span className="font-semibold text-black">+88 01012345678</span>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden border-t border-gray-200 bg-white px-6 pb-4">
          <ul className="flex flex-col gap-4 text-[15px] font-medium text-gray-800">
            <li>
              <Link href="/" onClick={() => setOpen(false)}>
                Home
              </Link>
            </li>

            <li>
              <Link href="/products" onClick={() => setOpen(false)}>
                Products
              </Link>
            </li>

            <li>
              <Link href="/categories" onClick={() => setOpen(false)}>
                Categories
              </Link>
            </li>

            <li>
              <Link href="/offers" onClick={() => setOpen(false)}>
                Offers
              </Link>
            </li>

            <li>
              <Link href="/compare" onClick={() => setOpen(false)}>
                Compare
              </Link>
            </li>

            <li>
              <Link href="/signin" onClick={() => setOpen(false)}>
                Login
              </Link>
            </li>
          </ul>

          {/* Hotline Mobile */}
          <div className="mt-4 text-[14px] font-medium text-gray-700">
            <span className="text-gray-500">Hotline:</span>{" "}
            <span className="font-semibold text-black">+88 01012345678</span>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
