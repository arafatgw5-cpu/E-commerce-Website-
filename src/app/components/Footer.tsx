"use client";

import React from "react";
import { ShoppingBag, Phone, Mail, MapPin } from "lucide-react";
import { FaFacebookF, FaLinkedinIn, FaInstagram } from "react-icons/fa";
import { RiTwitterXFill } from "react-icons/ri";

const ShofyFooter: React.FC = () => {
  return (
    <footer className="border-t border-gray-200 bg-[#f8fafc] mt-5">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Column 1 */}
          <div className="sm:col-span-2 lg:col-span-4">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-pink-400 via-amber-400 to-emerald-400 shadow-inner">
                <ShoppingBag className="text-white" size={20} />
              </div>
              <span className="text-3xl font-bold tracking-tight text-gray-900">
                Shofy.
              </span>
            </div>

            <p className="mt-5 max-w-sm text-sm leading-7 text-gray-600 sm:text-[15px]">
              We are a team of designers and developers that create high quality
              WordPress solutions for modern brands and businesses.
            </p>

            <div className="mt-6 flex items-center gap-3">
              <a
                href="#"
                aria-label="Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-gray-300 bg-white text-[#1877F2] transition-all duration-200 hover:-translate-y-0.5 hover:border-gray-400 hover:shadow-sm"
              >
                <FaFacebookF size={16} />
              </a>

              <a
                href="#"
                aria-label="X"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-gray-300 bg-white text-gray-900 transition-all duration-200 hover:-translate-y-0.5 hover:border-gray-400 hover:shadow-sm"
              >
                <RiTwitterXFill size={16} />
              </a>

              <a
                href="#"
                aria-label="LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-gray-300 bg-white text-[#0A66C2] transition-all duration-200 hover:-translate-y-0.5 hover:border-gray-400 hover:shadow-sm"
              >
                <FaLinkedinIn size={16} />
              </a>

              <a
                href="#"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-gray-300 bg-white text-[#E4405F] transition-all duration-200 hover:-translate-y-0.5 hover:border-gray-400 hover:shadow-sm"
              >
                <FaInstagram size={16} />
              </a>
            </div>
          </div>

          {/* Column 2 */}
          <div className="lg:col-span-2">
            <h3 className="text-lg font-semibold text-gray-900">My Account</h3>
            <ul className="mt-5 space-y-3 text-sm text-gray-600">
              <li>
                <a href="#" className="transition-colors hover:text-gray-900">
                  Home
                </a>
              </li>
              <li>
                <a href="#" className="transition-colors hover:text-gray-900">
                  Products
                </a>
              </li>
              <li>
                <a href="#" className="transition-colors hover:text-gray-900">
                  Categories
                </a>
              </li>
              <li>
                <a href="#" className="transition-colors hover:text-gray-900">
                  Offers
                </a>
              </li>
              <li>
                <a href="#" className="transition-colors hover:text-gray-900">
                  Compare
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3 */}
          <div className="lg:col-span-2">
            <h3 className="text-lg font-semibold text-gray-900">Information</h3>
            <ul className="mt-5 space-y-3 text-sm text-gray-600">
              <li>
                <a href="#" className="transition-colors hover:text-gray-900">
                  About
                </a>
              </li>
              <li>
                <a href="#" className="transition-colors hover:text-gray-900">
                  Contact
                </a>
              </li>
              <li>
                <a href="#" className="transition-colors hover:text-gray-900">
                  Inquiry
                </a>
              </li>
              <li>
                <a href="#" className="transition-colors hover:text-gray-900">
                  FAQs
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4 */}
          <div className="lg:col-span-4">
            <h3 className="text-lg font-semibold text-gray-900">Talk to Us</h3>

            <div className="mt-5 space-y-5">
              <div>
                <p className="mb-2 text-sm text-gray-500">
                  Got Questions? Call us
                </p>

                <a
                  href="tel:+67041390762"
                  className="group inline-flex items-center gap-3"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-gray-200 bg-white transition-transform duration-200 group-hover:scale-105">
                    <Phone size={18} className="text-gray-800" />
                  </div>
                  <span className="text-lg font-semibold tracking-tight text-gray-900 sm:text-xl">
                    +670 413 90 762
                  </span>
                </a>
              </div>

              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl border border-gray-200 bg-white">
                  <Mail size={18} className="text-gray-800" />
                </div>
                <a
                  href="mailto:shofy@support.com"
                  className="pt-2 text-sm font-medium text-gray-700 transition-colors hover:text-gray-900"
                >
                  shofy@support.com
                </a>
              </div>

              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl border border-gray-200 bg-white">
                  <MapPin size={18} className="text-gray-800" />
                </div>
                <p className="pt-2 text-sm text-gray-700">Dhaka, Bangladesh</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-gray-200 pt-6 text-center text-sm text-gray-500 md:mt-14 md:flex-row md:text-left">
          <div>© 2026 Shofy. All rights reserved.</div>
          <div>
            Proudly Powered by{" "}
            <span className="font-semibold text-violet-600">ReactBD</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default ShofyFooter;
