"use client";

import React from "react";

const Loader = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#f8fafc] px-4">
      <div className="flex flex-col items-center gap-8">
        <div className="relative flex h-32 w-32 items-center justify-center">
          <span className="absolute h-28 w-28 animate-ping rounded-full bg-blue-400/10"></span>

          <span className="absolute h-24 w-24 animate-spin rounded-full border-[5px] border-blue-500 border-t-transparent shadow-[0_0_18px_rgba(59,130,246,0.28)]"></span>

          <span className="absolute h-[72px] w-[72px] rounded-full border-[5px] border-indigo-500 border-r-transparent shadow-[0_0_16px_rgba(99,102,241,0.22)] [animation:spin_2.2s_linear_infinite_reverse]"></span>

          <span className="absolute h-12 w-12 animate-spin rounded-full border-[4px] border-purple-500 border-b-transparent shadow-[0_0_14px_rgba(168,85,247,0.22)]"></span>

          <span className="flex h-6 w-6 animate-pulse rounded-full bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-600 shadow-[0_0_20px_rgba(99,102,241,0.35)]"></span>
        </div>

        <div className="flex flex-col items-center gap-3">
          <p className="animate-pulse text-xl font-semibold tracking-[0.35em] text-gray-700">
            LOADING
          </p>

          <div className="flex gap-2">
            <span className="h-2.5 w-2.5 animate-bounce rounded-full bg-blue-500 [animation-delay:-0.3s]"></span>
            <span className="h-2.5 w-2.5 animate-bounce rounded-full bg-indigo-500 [animation-delay:-0.15s]"></span>
            <span className="h-2.5 w-2.5 animate-bounce rounded-full bg-purple-500"></span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Loader;