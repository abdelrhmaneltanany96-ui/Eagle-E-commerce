
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-[#e2e5dc] bg-[#fafaf8]">
      <div className="container mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 px-5 py-8 text-xs sm:flex-row sm:px-8 lg:px-12">

        <Link
          href="/"
          className="text-xl font-extrabold tracking-[-0.07em]"
        >
          EAGLE<span className="text-[#63893d]">.</span>
        </Link>

        <p className="text-[#747d70]">
          A little upgrade for your everyday.
        </p>

        <a
          href="#"
          className="flex items-center gap-2 font-medium text-[#20322a] transition-colors hover:text-[#63893d]"
        >
          Back to top
          <ArrowRight size={14} className="-rotate-90" />
        </a>

      </div>
    </footer>
  );
}