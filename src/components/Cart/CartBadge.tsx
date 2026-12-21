"use client";

import { useEffect, useState } from "react";
import { CartService } from "@/services/CartServices";
import { CART_UPDATED } from "@/lib/cartEvents";

export default function CartBadge() {
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    async function getCartCount() {
        const response = await CartService.getLoggedUserCart();
        setCartCount(response.data.products.length);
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
  }, []);

  if (cartCount === 0) return null;

  return (
    <span className="absolute -right-4 -top-3 flex size-5 items-center justify-center rounded-full bg-[#63893d] text-[10px] font-bold text-white">
      {cartCount}
    </span>
  );
}