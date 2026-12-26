import Link from "next/link";
import { ShoppingBag, ArrowRight, ArrowLeft } from "lucide-react";

export default function LoginRequired() {
  return (
    <section className="flex min-h-[65vh] items-center justify-center px-5 py-16">

      <div className="mx-auto max-w-xl text-center">

        {/* Icon */}
        <div className="mx-auto mb-8 flex size-20 items-center justify-center rounded-full bg-[#e9efdf]">
          <ShoppingBag
            size={34}
            className="text-[#20322a]"
            strokeWidth={1.5}
          />
        </div>

        {/* Content */}
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#63893d]">
          Welcome to Eagle
        </p>

        <h1 className="mb-5 text-3xl font-bold tracking-tight text-[#20322a] sm:text-4xl">
          Your Shopping Journey Starts Here.
        </h1>

        <p className="mx-auto mb-9 max-w-md text-sm leading-7 text-gray-500">
          Sign in to your account to access your cart,
          manage your items, and enjoy a seamless shopping experience.
        </p>

        {/* Sign In Button */}
        <Link
          href="/auth/signin"
          className="group inline-flex items-center gap-4 rounded-full bg-[#20322a] px-8 py-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#63893d] hover:shadow-lg"
        >
          Sign In to Continue

          <ArrowRight
            size={18}
            className="transition-transform duration-300 group-hover:translate-x-1"
          />
        </Link>

        {/* Back to Products */}
        <div className="mt-7">
          <Link
            href="/products"
            className="group inline-flex items-center gap-2 text-sm font-medium text-gray-500 transition-colors hover:text-[#63893d]"
          >
            <ArrowLeft
              size={15}
              className="transition-transform duration-300 group-hover:-translate-x-1"
            />

            Continue Shopping
          </Link>
        </div>

      </div>
    </section>
  );
}