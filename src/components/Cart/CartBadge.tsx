"use client";

import { useEffect, useState } from "react";
import { CartService } from "@/services/CartServices";
import { CART_UPDATED } from "@/lib/cartEvents";

import { useSession } from "next-auth/react";

export default function CartBadge() {
  const [cartCount, setCartCount] = useState(0);
  const { data: session, status } = useSession();

  useEffect(() => {
    async function getCartCount() {
      if (status !== "authenticated" || !session?.accessToken) {
        return;
      }

      try {
        const response = await CartService.getLoggedUserCart(
          session.accessToken
        );

        if (response.data?.products) {
          setCartCount(response.data.products.length);
        }
      } catch (error) {
        console.error("Failed to get cart count:", error);
      }
    }

    getCartCount();

    function handleCartUpdate(event: Event) {
      const customEvent = event as CustomEvent<number>;
      setCartCount(customEvent.detail);
    }

    window.addEventListener(CART_UPDATED, handleCartUpdate);

    return () => {
      window.removeEventListener(CART_UPDATED, handleCartUpdate);
    };
  }, [status, session?.accessToken]);

  if (cartCount === 0) return null;

  return (
    <span className="absolute -right-4 -top-3 flex size-5 items-center justify-center rounded-full bg-[#63893d] text-[10px] font-bold text-white">
      {cartCount}
    </span>
  );
}