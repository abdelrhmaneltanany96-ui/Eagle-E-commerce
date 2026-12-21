import ShippingAddressForm from "../ShippingAddressForm";

export const metadata = {
  title: "Shipping address | TechMart",
};

type AddressProps = {
  params: Promise<{
    cartid: string;
  }>;
};

export default async function Address({ params }: AddressProps) {
  const { cartid } = await params;

  return (
    <main
      id="main-content"
      className="mx-auto grid max-w-7xl items-center gap-10 px-5 pt-6 pb-12 font-(family-name:--font-geist-sans) text-[#1d2c26] sm:px-8 sm:pt-8 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:px-12 xl:gap-24"
    >
      <ShippingAddressForm cartId={cartid} />
      <div
        aria-hidden="true"
        className="hidden min-h-[520px] self-stretch rounded-3xl bg-[#e9efdf] bg-[url('/delivery-route.png')] bg-cover bg-center bg-no-repeat lg:block"
      />
    </main>
  );
}
