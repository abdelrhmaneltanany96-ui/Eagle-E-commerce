"use client"
import CartBadge from "../../Cart/CartBadge";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession, signOut } from "next-auth/react";
import { useState } from "react";


const links = [
  {
    name: "Products",
    path: "/products",
  },
  {
    name: "Categories",
    path: "/categories",
  },
  {
    name: "Brands",
    path: "/brands",
  },
  {
    name: "Orders",
    path: "/allorders",
    protected: true,
  },
  {
    name: "Cart",
    path: "/cart",
    protected: true,
  },
];

export default function Navbar() {
  const { data: session, status } = useSession();
  const [isOpen, setIsOpen] = useState(false);
  const isLoggedIn = status === "authenticated";
  const pathname = usePathname();
  return (
    <>
      <div className="bg-[#1d2c26] px-4 py-2.5 text-center text-xs tracking-wide text-white">
        Your world. Your choices.{" "}
        <span className="ml-2 text-[#ceec9b]">
          Shop smarter. Live better.
        </span>
      </div>

      <header className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-5 px-5 py-6 sm:px-8 lg:px-12">

        <Link
          href="/"
          aria-label="Eagle home"
          className="flex items-center gap-2.5 text-2xl font-extrabold tracking-[-0.07em]"
        >
          <span className="flex size-9 items-center justify-center overflow-hidden rounded-xl bg-[#20322a]">
            <img
              src="/favicon.ico"
              alt="Eagle Logo"
              className="size-10 object-cover"
            />
          </span>

          <span>
            EAGLE<span className="text-[#63893d]">.</span>
          </span>
        </Link>

        <nav
          aria-label="Main navigation"
          className="order-3 flex w-full justify-center gap-7 border-t border-[#e5e7df] pt-4 text-sm sm:order-none sm:w-auto sm:border-0 sm:pt-0"
        >
          {links
            .filter((link) => !link.protected || isLoggedIn)
            .map((link) => {
              const isActive =
                pathname === link.path ||
                pathname.startsWith(`${link.path}/`);

              return (
                <Link
                  key={link.name}
                  href={link.path}
                  className={`transition-colors duration-200 ${isActive
                    ? "font-bold text-[#63893d]"
                    : "font-medium text-[#1d2c26] hover:text-[#64843f]"
                    }`}
                >
                  {link.name === "Cart" ? (
                    <span className="relative">
                      Cart
                      <CartBadge />
                    </span>
                  ) : (
                    link.name
                  )}
                </Link>
              );
            })}
        </nav>

        <div className="relative flex items-center gap-4">
          {status === "authenticated" ? (
            <>
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex size-10 items-center justify-center rounded-full bg-[#1d2c26] text-lg font-bold uppercase text-[#ceec9b] ring-2 ring-[#d9dfd3] transition hover:ring-[#63893d]"
              >
                {session?.user?.name?.charAt(0) || "U"}
              </button>

              {isOpen && (
                <div className="absolute right-0 top-14 z-50 w-56 overflow-hidden rounded-xl border border-[#e5e7df] bg-white shadow-lg">

                  <div className="border-b border-[#e5e7df] px-4 py-3">
                    <p className="text-sm font-bold text-[#1d2c26]">
                      {session?.user?.name}
                    </p>

                    <p className="mt-1 truncate text-xs text-gray-500">
                      {session?.user?.email}
                    </p>
                  </div>

                  <button
                    onClick={() => signOut({ callbackUrl: "/auth/signin" })}
                    className="w-full border-t border-[#e5e7df] px-4 py-3 text-left text-sm font-semibold text-red-600 transition hover:bg-red-50"
                  >
                    Log Out
                  </button>

                </div>
              )}
            </>
          ) : status === "unauthenticated" ? (
            <Link
              href="/auth/signin"
              className="rounded-full bg-[#1d2c26] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#63893d]"
            >
              Sign In
            </Link>
          ) : null}
        </div>

      </header>
    </>
  );
}