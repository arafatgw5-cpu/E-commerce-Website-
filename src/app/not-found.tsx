import Link from "next/link";
import { Home } from "lucide-react";

const NotFoundPage = () => {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#f8fafc] px-4 text-center">
      {/* Big 404 */}
      <h1 className="animate-pulse bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-[110px] font-black tracking-[-6px] text-transparent drop-shadow-[0_0_30px_rgba(59,130,246,0.35)] sm:text-[128px]">
        404
      </h1>

      {/* Title */}
      <h2 className="mt-1 text-3xl font-semibold text-gray-800">
        Page Not Found
      </h2>

      {/* Subtitle */}
      <p className="mt-3 max-w-md text-base text-gray-500">
        Sorry, the page you are looking for doesn&apos;t exist or has been
        moved.
      </p>

      {/* Premium animated rings */}
      <div className="relative mt-12 flex h-64 w-64 items-center justify-center">
        <span className="absolute h-64 w-64 animate-ping rounded-full bg-blue-300 opacity-10"></span>

        <span className="absolute h-52 w-52 animate-spin rounded-full border-[6px] border-blue-500 border-t-transparent shadow-[0_0_25px_rgba(59,130,246,0.35)]"></span>

        <span className="absolute h-40 w-40 rounded-full border-[6px] border-indigo-500 border-r-transparent shadow-[0_0_20px_rgba(99,102,241,0.3)] [animation:spin_2.5s_linear_infinite_reverse]"></span>

        <span className="absolute h-28 w-28 animate-spin rounded-full border-[6px] border-purple-500 border-b-transparent shadow-[0_0_16px_rgba(168,85,247,0.3)]"></span>

        <span className="flex h-16 w-16 animate-pulse items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-purple-600 shadow-[0_0_30px_rgba(59,130,246,0.45)]">
          <span className="h-5 w-5 animate-ping rounded-full bg-white/40"></span>
        </span>
      </div>

      {/* Button */}
      <Link
        href="/"
        className="group mt-14 flex items-center gap-3 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 px-8 py-4 text-lg font-medium text-white shadow-xl transition-all duration-300 hover:scale-105 hover:shadow-2xl active:scale-95"
      >
        <Home
          size={22}
          className="transition-transform duration-300 group-hover:-translate-x-1"
        />
        Back to Home
      </Link>
    </div>
  );
};

export default NotFoundPage;
