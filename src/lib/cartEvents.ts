export const CART_UPDATED = "cart-updated";

export function notifyCartUpdated(count: number) {
  window.dispatchEvent(
    new CustomEvent(CART_UPDATED, {
      detail: count,
    })
  );
}