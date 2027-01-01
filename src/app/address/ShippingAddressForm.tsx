"use client";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Check,
  Loader2,
  MapPin,
  Phone,
} from "lucide-react";
import Link from "next/link";
import { useRef, useState, type SubmitEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { orderServices } from "../../services/OrderServices";
import { useSession } from "next-auth/react";

const fieldStyle =
  "w-full rounded-xl border border-[#d7ded3] bg-white py-3 pr-4 pl-11 text-base outline-none transition-colors placeholder:text-[#838a82] focus:border-[#63893d] focus:ring-3 focus:ring-[#63893d]/15 sm:text-sm";
const iconStyle =
  "pointer-events-none absolute top-4 left-4 size-4 text-[#64755e]";
const buttonStyle =
  "h-12 gap-2 rounded-full bg-[#1d2c26] px-4 text-white hover:bg-[#364e40] focus-visible:ring-[#63893d]/40 sm:gap-5 sm:px-6";




export default function ShippingAddressForm({ cartId }: { cartId: string }) {
  const { data: session } = useSession();

  const [address, setAddress] = useState({ city: "", phone: "", details: "" });
  const [reviewing, setReviewing] = useState(false);
  const current = reviewing ? 2 : 1;
  const heading = useRef<HTMLHeadingElement>(null);
  const [isOrdering, setIsOrdering] = useState(false);

  const [paymentMethod, setPaymentMethod] = useState<"card" | "cash">("card");
  const [orderError, setOrderError] = useState("");

  function reviewAddress(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setAddress({
      city: String(data.get("city")).trim(),
      phone: String(data.get("phone")).trim(),
      details: String(data.get("details")).trim(),
    });
    setReviewing(true);
    heading.current?.focus();
  }


  


  // async function createOrder() {
  //   setIsOrdering(true);
  //   const response = await orderServices.createOrder(cartId, address);
  //   setIsOrdering(false);


  //   location.href = response.session.url;
  //   // open(response.session.url, "_self")
  // }
  async function handlePlaceOrder() {
    try {
      setIsOrdering(true);
      setOrderError("");

      const accessToken = session?.accessToken;
      const origin = window.location.origin;

      if (!accessToken) {
        throw new Error("Please sign in again.");
      }

      if (paymentMethod === "card") {
        const response = await orderServices.createOrder(
          cartId,
          address,
          accessToken
          ,origin
        );

        if (!response?.session?.url) {
          throw new Error("Unable to create checkout session.");
        }

        window.location.href = response.session.url;

      } else {
        const response = await orderServices.createCashOrder(
          cartId,
          address,
          accessToken
        );

        if (response.status === "success") {
          window.location.href = `/allorders/${response.data._id}`;
        } else {
          throw new Error("Unable to place cash order.");
        }
      }

    } catch (error) {
      console.error(error);

      setOrderError(
        error instanceof Error
          ? error.message
          : "Something went wrong"
      );

    } finally {
      setIsOrdering(false);
    }
  }

  return (
    <div className="container rounded-3xl bg-[#e9efdf] mx-auto max-w-7xl px-5 py-10 sm:px-8 lg:px-12">
      <section className="w-full min-w-0 max-w-xl">
        <ol
          aria-label="Checkout progress"
          className="flex items-center text-xs font-medium text-[#677163] sm:text-sm"
        >
          {["Cart", "Shipping", "Review"].map((step, index) => {
            return (
              <li
                key={step}
                aria-current={index === current ? "step" : undefined}
                className="flex items-center gap-1.5 aria-current:font-semibold aria-current:text-[#20322a] sm:gap-2"
              >
                {index > 0 && (
                  <span className="mx-2 h-px w-5 bg-[#dce3d6] sm:mx-3 sm:w-12" />
                )}

                <span
                  className={`grid size-7 place-items-center rounded-full text-xs font-semibold transition-colors ${index < current
                    ? "bg-[#d0ed98] text-[#20322a]"
                    : index === current
                      ? "bg-[#20322a] text-white"
                      : "border border-[#dce3d6] bg-white text-[#8a9385]"
                    }`}
                >
                  {index < current ? (
                    <Check size={14} strokeWidth={2.5} />
                  ) : (
                    index + 1
                  )}
                </span>

                {step}
              </li>
            );
          })}
        </ol>

        <h1
          ref={heading}
          tabIndex={-1}
          aria-live="polite"
          className="mt-8 text-3xl font-semibold tracking-tight text-[#20322a] outline-none sm:text-4xl"
        >
          {reviewing ? "Review address" : "Shipping address"}
          <span className="text-[#63893d]">.</span>
        </h1>

        <p className="mb-7 mt-2 text-sm leading-6 text-[#747d70] sm:text-base">
          {reviewing
            ? "Check your street address and phone number."
            : "Where should we deliver your order?"}
        </p>

        {reviewing ? (
          <>
            <dl className="space-y-5 rounded-2xl border border-[#e7ebdf] bg-[#f7f9f4] p-5 text-sm sm:p-6">
              <div>
                <dt className="font-semibold text-[#20322a]">
                  Shipping address
                </dt>
                <dd className="mt-2 whitespace-pre-line wrap-anywhere leading-6 text-[#677163]">
                  {address.details}
                </dd>
                <dd className="mt-1 wrap-anywhere text-[#677163]">
                  {address.city}
                </dd>
              </div>

              <div>
                <dt className="font-semibold text-[#20322a]">
                  Phone number
                </dt>
                <dd className="mt-2 text-[#677163]">
                  {address.phone}
                </dd>
              </div>
            </dl>

            {/* Payment Method */}
            <div className="mt-6">
              <h2 className="mb-3 text-sm font-semibold text-[#20322a]">
                Payment Method
              </h2>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => setPaymentMethod("card")}
                  className={`rounded-xl border p-4 text-left transition ${paymentMethod === "card"
                    ? "border-[#63893d] bg-[#f1f6e9] ring-2 ring-[#63893d]/15"
                    : "border-[#dce3d6] bg-white hover:border-[#63893d]"
                    }`}
                >
                  <p className="font-semibold text-[#20322a]">
                    Credit / Debit Card
                  </p>
                  <p className="mt-1 text-xs text-[#747d70]">
                    Pay securely online
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod("cash")}
                  className={`rounded-xl border p-4 text-left transition ${paymentMethod === "cash"
                    ? "border-[#63893d] bg-[#f1f6e9] ring-2 ring-[#63893d]/15"
                    : "border-[#dce3d6] bg-white hover:border-[#63893d]"
                    }`}
                >
                  <p className="font-semibold text-[#20322a]">
                    Cash on Delivery
                  </p>
                  <p className="mt-1 text-xs text-[#747d70]">
                    Pay when your order arrives
                  </p>
                </button>
              </div>
            </div>

            {orderError && (
              <p className="mt-4 text-sm text-red-600">
                {orderError}
              </p>
            )}
          </>
        ) : (
          <form
            id="shipping"
            method="post"
            onSubmit={reviewAddress}
            className="space-y-5"
          >
            {/* Phone Number */}
            <label className="block text-sm font-medium text-[#344238]">
              Phone number
              <span className="relative mt-2 block font-normal">
                <Phone className={iconStyle} />
                <Input
                  className={`h-12 rounded-xl border-[#dce3d6] bg-white shadow-none focus-visible:border-[#63893d] focus-visible:ring-[#63893d]/20 ${fieldStyle}`}
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  placeholder="010 1234 5678"
                  defaultValue={address.phone}
                  pattern="\+?(?:[0-9][ \-]?){6,14}[0-9]"
                  title="Enter 7 to 15 digits, with optional spaces, hyphens or a leading +."
                  required
                />
              </span>
            </label>

            {/* City */}
            <label className="block text-sm font-medium text-[#344238]">
              City
              <span className="relative mt-2 block font-normal">
                <Building2 className={iconStyle} />
                <Input
                  className={`h-12 rounded-xl border-[#dce3d6] bg-white shadow-none focus-visible:border-[#63893d] focus-visible:ring-[#63893d]/20 ${fieldStyle}`}
                  name="city"
                  autoComplete="address-level2"
                  placeholder="e.g. Cairo"
                  defaultValue={address.city}
                  pattern=".*\S.*"
                  title="Enter your city."
                  required
                />
              </span>
            </label>

            {/* Address Details */}
            <label className="block text-sm font-medium text-[#344238]">
              Address details
              <span className="relative mt-2 block font-normal">
                <MapPin className={iconStyle} />
                <textarea
                  className={`block min-h-28 resize-y rounded-xl border border-[#dce3d6] bg-white shadow-none focus:border-[#63893d] focus:outline-none focus:ring-2 focus:ring-[#63893d]/20 ${fieldStyle}`}
                  name="details"
                  autoComplete="street-address"
                  placeholder="Street name, building number, floor, and apartment"
                  defaultValue={address.details}
                  onChange={({ currentTarget }) =>
                    currentTarget.setCustomValidity(
                      currentTarget.value.trim()
                        ? ""
                        : "Enter your street address."
                    )
                  }
                  required
                />
              </span>
            </label>
          </form>
        )}

        <div className="mt-8 flex items-center justify-between gap-3 border-t border-[#e9ede5] pt-6 max-[350px]:flex-col-reverse">
          <Link
            href="/cart"
            className="flex items-center gap-2 text-sm font-medium text-[#677163] transition-colors hover:text-[#63893d]"
          >
            <ArrowLeft size={16} />
            Back to cart
          </Link>

          {reviewing ? (
            <Button
              key="edit"
              type="button"
              className={buttonStyle}
              onClick={handlePlaceOrder}
              disabled={isOrdering}
            >
              {isOrdering && <Loader2 className="size-4 animate-spin" />}

              {paymentMethod === "card" ? "Continue to Payment" : "Place Order"}
            </Button>
          ) : (
            <Button type="submit" form="shipping" className={buttonStyle}>
              Review address
              <ArrowRight className="text-[#d0ed98]" />
            </Button>
          )}
        </div>
      </section>
    </div>
  );
}

