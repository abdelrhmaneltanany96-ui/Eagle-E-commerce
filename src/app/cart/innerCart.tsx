"use client"
import { Separator } from "@/components/ui/separator";
import { formatPrice } from "@/lib/utils";
import CartProduct from "@/components/product/CartProduct";
import { ArrowLeft, ArrowRight, Loader2, ShoppingBag, Trash2 } from "lucide-react";
import {
    Card,
    CardContent,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CartResponse } from '@/interfaces/CartResponse';
import { CartService } from "@/services/CartServices";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { notifyCartUpdated } from "@/lib/cartEvents";
import { useSession } from "next-auth/react";



export default function InnerCart({ cartResponse }: { cartResponse: CartResponse }) {
    const { data: session } = useSession();
    const [innerResponse, setInnerResponse] = useState<CartResponse>(cartResponse)
    const router = useRouter();
    // const [products, setProducts] = useState(cartResponse.data.products);
    const [isClearing, setIsClearing] = useState(false)

    async function removeItem(productId: string) {
        if (!session?.accessToken) return;
        const response = await CartService.removeProductFromCart(productId, session.accessToken)
        setInnerResponse(response)
        notifyCartUpdated(response.data.products.length);
        // router.refresh()
        // setProducts((prev) =>
        //     prev.filter((product) => product.product._id !== productId)
        // );
    }


    async function updateQuantity(productId: string, count: number) {
        if (!session?.accessToken) return;

        const response = await CartService.updateQuantity(productId, count, session.accessToken);
        setInnerResponse(response)
        notifyCartUpdated(response.data.products.length);
    }

    async function clearCart() {
        setIsClearing(true)
        if (!session?.accessToken) return;
        const response = await CartService.clearCart(session.accessToken);
        setInnerResponse(response)
        notifyCartUpdated(response.data.products.length);
        setIsClearing(false)
    }

    if (innerResponse.numOfCartItems == 0) {
        return (
            <div className="container mx-auto max-w-2xl px-4 py-16">
                <Card className=" shadow-none">
                    <CardContent className="flex flex-col items-center justify-center px-6 py-16 text-center">
                        {/* Icon Badge */}
                        <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-muted/60 ring-8 ring-muted/20">
                            <ShoppingBag
                                className="h-10 w-10 text-muted-foreground"
                                strokeWidth={1.5}
                            />
                        </div>

                        {/* Heading & Copy */}
                        <h1 className="text-2xl font-semibold tracking-tight text-foreground">
                            Your cart is empty
                        </h1>
                        <p className="mt-2 max-w-sm text-sm text-muted-foreground">
                            Looks like you haven’t added anything to your cart yet. Explore
                            our latest arrivals and find something you’ll love.
                        </p>

                        {/* Primary & Secondary Actions */}
                        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                            <Link href={"/products"} className="gap-2 flex items-center">
                                Start Shopping
                                <ArrowRight className="h-4 w-4 pt-0.5" />
                            </Link>
                        </div>
                    </CardContent>
                </Card>
            </div>
        );
    }


    return (
        <div className="">

            <div className="mb-8 flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Shopping Cart</h1>
                    <p className="text-sm text-muted-foreground">
                        {innerResponse.data.products.length} items in your bag
                    </p>
                </div>
            </div>


            <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">

                <div className="space-y-4 lg:col-span-2">
                    {innerResponse.data.products.map((item) => (
                        <CartProduct
                            item={item}
                            key={item._id}
                            removeItem={removeItem}
                            updateQuantity={updateQuantity}
                        />
                    ))}
                    <div className="flex flex-wrap items-center justify-between gap-3">
                        <Link
                            href="/products"
                            className="inline-flex items-center gap-2 rounded-xl border border-[#d7ded3] bg-white px-4 py-2.5 text-sm font-semibold text-[#20322a] transition hover:border-[#63893d] hover:bg-[#f1f6e9]"
                        >
                            <ArrowLeft size={16} />
                            Continue Shopping
                        </Link>

                        <Button disabled={isClearing} onClick={clearCart}>
                            {isClearing ? (
                                <Loader2 className="mr-1 size-4 animate-spin" />
                            ) : (
                                <Trash2 className="mr-1 size-3" />
                            )}
                            Clear Cart
                        </Button>
                    </div>
                </div>

                <div className="">
                    <Card className="sticky top-6">

                        <CardHeader>
                            <CardTitle>Order Summary</CardTitle>
                        </CardHeader>

                        <CardContent className="space-y-4">
                            <div className="space-y-2 text-sm">
                                <div className="flex justify-between">
                                    <span className="text-muted-foreground">Subtotal</span>
                                    <span>{formatPrice(innerResponse.data.totalCartPrice)}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-muted-foreground">Shipping</span>
                                    <span>Free</span>
                                </div>
                            </div>

                            <Separator />

                            <div className="flex justify-between text-base font-bold">
                                <span>Total</span>
                                <span>{formatPrice(innerResponse.data.totalCartPrice)}</span>
                            </div>
                        </CardContent>

                        <CardFooter className="flex-col gap-3">
                            <Button
                                onClick={() => router.push("/address/" + cartResponse.cartId)}
                                className="w-full"
                                size="lg"
                            >
                                Proceed to Checkout
                                <ArrowRight className="ml-2 h-4 w-4" />
                            </Button>
                        </CardFooter>

                    </Card>
                </div>

            </div>

        </div>
    )
}
