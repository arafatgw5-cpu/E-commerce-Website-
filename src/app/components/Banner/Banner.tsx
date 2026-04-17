import Image from "next/image";
import Link from "next/link";
import React from "react";

const Banner = () => {
  return (
    <section className="w-full bg-[#135c69] mb-4">
      <div className="mx-auto flex max-w-[1280px] flex-col-reverse items-center justify-between px-6 py-16 md:flex-row">
        <div className="max-w-xl text-white">
          <p className="text-sm font-semibold">Starting at $999.90</p>

          <h1 className="mt-4 text-4xl font-bold leading-tight md:text-6xl">
            The best tablet <br /> Collection 2024
          </h1>

          <p className="mt-5 text-base font-medium">
            Exclusive offer{" "}
            <span className="font-bold text-yellow-400">-30% off</span> this
            week{" "}
            <span className="ml-2 rounded-full bg-blue-600 px-3 py-1 text-sm">
              Tablets
            </span>
          </p>

          <Link href="/products">
          
            <button className="mt-8 rounded-md bg-white px-6 py-3 font-semibold text-black transition hover:bg-gray-200">
              Shop Now →
            </button>
          </Link>
        </div>

        <div className="mb-10 w-full max-w-md md:mb-0 md:max-w-lg">
          <Image
            src="https://shofy.reactbd.com/bannerImageOne.png"
            alt="Banner Watch"
            width={500}
            height={500}
            className="h-auto w-full object-contain"
            priority
          />
        </div>
      </div>
    </section>
  );
};

export default Banner;