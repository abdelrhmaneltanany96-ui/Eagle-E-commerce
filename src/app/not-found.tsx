import Link from "next/link";
import { ArrowLeft, Search } from "lucide-react";

export default function NotFound() {
  return (
    <main className="flex min-h-[75vh] items-center justify-center bg-[#fafaf8] px-5 py-20">

      <div className="mx-auto max-w-xl text-center">

        <p className="mb-5 text-xs font-bold tracking-[0.25em] text-[#63893d]">
          EAGLE / PAGE NOT FOUND
        </p>

        <h1 className="text-[120px] font-extrabold leading-none tracking-[-0.09em] text-[#20322a] sm:text-[160px]">
          404
        </h1>

        <h2 className="mt-6 text-3xl font-semibold tracking-tight text-[#20322a]">
          Looks like you're lost.
        </h2>

        <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-[#747d70]">
          The page you're looking for doesn't exist or may have been moved.
          Let's get you back to discovering something better.
        </p>

        <Link
          href="/"
          className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#20322a] px-7 py-4 text-sm font-semibold text-white transition-colors hover:bg-[#63893d]"
        >
          <ArrowLeft size={16} />
          Back to homepage
        </Link>

        <div className="mt-12 flex items-center justify-center gap-2 text-xs text-[#899083]">
          <Search size={14} />
          <span>Explore something worth finding.</span>
        </div>

      </div>

    </main>
  );
}