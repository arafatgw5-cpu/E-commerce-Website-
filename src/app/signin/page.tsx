"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Eye, EyeOff, Mail, Lock } from "lucide-react";
import Image from "next/image";

const SignInPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = {
      email,
      password,
      rememberMe,
    };
    console.log("Sign In Data:", formData);
  };

  const handleGoogleLogin = () => {
    console.log("Google login clicked");
  };

  const handleGithubLogin = () => {
    console.log("GitHub login clicked");
  };

  return (
    <div className="min-h-screen bg-[#f6f6f6] px-4 py-12">
      <div className="mx-auto flex max-w-[420px]  mt-3 flex-col items-center">
        <Link
          href="/"
          className="mb-8 flex h-[58px] w-full max-w-[360px] items-center justify-center rounded-md border border-gray-200 bg-white shadow-sm transition hover:shadow"
        >
          <div className="flex items-center gap-2">
            <Image
              src="https://shofy.botble.com/storage/main/general/logo.png"
              alt="Shofy Logo"
              width={120}
              height={40}
              className="h-8 w-auto object-contain"
            />
            {/* <h1 className="text-[24px] font-bold text-[#0b1320]">
              Shofy<span>.</span>
            </h1> */}
          </div>
        </Link>

        <h2 className="text-[44px] font-bold leading-none text-[#0b1320]">
          Sign In
        </h2>

        <p className="mb-8 mt-3 text-center text-[14px] text-[#6b7280]">
          Welcome back! Please sign in to your account.
        </p>

        <div className="w-full rounded-md bg-white p-8 shadow-sm">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-[14px] font-medium text-[#111827]"
              >
                Email address
              </label>

              <div className="flex h-[46px] items-center rounded-md border border-gray-300 bg-white px-3 focus-within:border-blue-500">
                <Mail size={18} className="mr-2 text-gray-400" />
                <input
                  id="email"
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-full w-full bg-transparent text-[14px] text-[#111827] outline-none placeholder:text-gray-400"
                  required
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="password"
                className="mb-2 block text-[14px] font-medium text-[#111827]"
              >
                Password
              </label>

              <div className="flex h-[46px] items-center rounded-md border border-gray-300 bg-white px-3 focus-within:border-blue-500">
                <Lock size={18} className="mr-2 text-gray-400" />
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="h-full w-full bg-transparent text-[14px] text-[#111827] outline-none placeholder:text-gray-400"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-gray-400 transition hover:text-gray-600"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between gap-4">
              <label className="flex cursor-pointer items-center gap-2 text-[13px] text-[#111827]">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={() => setRememberMe(!rememberMe)}
                  className="h-4 w-4 rounded border-gray-300 accent-blue-600"
                />
                Remember me
              </label>

              <Link
                href="/forgot-password"
                className="text-[13px] font-medium text-[#2563eb] hover:underline"
              >
                Forgot your password?
              </Link>
            </div>

            <button
              type="submit"
              className="h-[46px] w-full rounded-md bg-[#2563eb] text-[15px] font-semibold text-white transition hover:bg-[#1d4ed8]"
            >
              Sign in
            </button>
          </form>

          <div className="my-6 flex items-center gap-3">
            <div className="h-[1px] flex-1 bg-gray-300" />
            <span className="text-[13px] text-gray-500">Or continue with</span>
            <div className="h-[1px] flex-1 bg-gray-300" />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={handleGoogleLogin}
              className="flex h-[44px] items-center justify-center gap-2 rounded-md border border-gray-300 bg-white text-[14px] font-medium text-[#374151] transition hover:bg-gray-50"
            >
              <span className="text-[22px] font-bold text-[#ea4335]">G</span>
              Google
            </button>

            <button
              type="button"
              onClick={handleGithubLogin}
              className="flex h-[44px] items-center justify-center gap-2 rounded-md border border-gray-300 bg-white text-[14px] font-medium text-[#374151] transition hover:bg-gray-50"
            >
              <span className="text-[18px] font-bold text-[#111827]">◎</span>
              GitHub
            </button>
          </div>

          <p className="mt-6 text-center text-[14px] text-[#6b7280]">
            Don&apos;t have an account?{" "}
            <Link
              href="/signup"
              className="font-medium text-[#2563eb] hover:underline"
            >
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignInPage;
