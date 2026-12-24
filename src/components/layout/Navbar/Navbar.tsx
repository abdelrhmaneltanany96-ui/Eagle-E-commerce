"use client"
import CartBadge from "../../Cart/CartBadge";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession, signOut } from "next-auth/react";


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

        <div className="flex gap-4">
          {status !== "loading" && (
            <>
              {!isLoggedIn ? (
                <>
                  <Link
                    href="/auth/signup"
                    className="flex items-center gap-2 rounded-full border border-[#d9dfd3] px-4 py-2.5 text-xs font-semibold transition-colors hover:bg-[#eaf1e0]"
                  >
                    SignUp
                  </Link>

                  <Link
                    href="/auth/signin"
                    className="flex items-center gap-2 rounded-full border border-[#d9dfd3] px-4 py-2.5 text-xs font-semibold transition-colors hover:bg-[#eaf1e0]"
                  >
                    SignIn
                  </Link>
                </>
              ) : (
                <button
                  onClick={() => signOut({ callbackUrl: "/auth/signin" })}
                  className="flex items-center gap-2 rounded-full border border-[#d9dfd3] px-4 py-2.5 text-xs font-semibold transition-colors hover:bg-[#eaf1e0]"
                >
                  SignOut
                </button>
              )}
            </>
          )}
        </div>

      </header>
    </>
  );
}