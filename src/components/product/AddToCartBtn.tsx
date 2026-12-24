import React, { useState } from 'react'
import { Button } from '../ui/button'
import { Loader2, ShoppingCart } from 'lucide-react'
import { toast } from '../ui/toast';
import { CartService } from '@/services/CartServices';
import { notifyCartUpdated } from "@/lib/cartEvents";
import { useSession } from "next-auth/react";

export default function AddToCartBTN({ id }: { id: string }) {

    const { data: session } = useSession();
    const [isLoading, setIsLoading] = useState(false);


    async function addProductToCart() {
        if (!session?.accessToken) {
            toast.add({
                title: "Login required",
                description: "Please login first to add products to your cart.",
                type: "error",
            });
            return;
        }

        try {
            setIsLoading(true);

            const response = await CartService.addProductToCart(id, session.accessToken);

            notifyCartUpdated(response.data.products.length);

            toast.add({
                title: "Product added to cart",
                description: response.message,
                type: "success",
            });
        } catch (error) {
            toast.add({
                title: "Something went wrong",
                description: "Could not add product to cart.",
                type: "error",
            });
        } finally {
            setIsLoading(false);
        }
    }


    return (
        <Button
            className="w-full shrink py-6 rounded-xl bg-[#1D2C26] text-white hover:bg-[#1D2C26] hover:text-white transition-all duration-300 font-medium shadow-sm hover:shadow-md"
            onClick={addProductToCart}
            disabled={isLoading}
        >
            {isLoading ? (
                <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    adding to cart...
                </>

            ) : (
                <>
                    <ShoppingCart className="h-4 w-4" />
                    Add to Cart
                </>
            )}
        </Button>
    )
}
