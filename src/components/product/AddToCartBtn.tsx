import React, { useState } from 'react'
import { Button } from '../ui/button'
import { Loader2, ShoppingCart } from 'lucide-react'
import { toast } from '../ui/toast';
import { CartService } from '@/services/CartServices';
import { notifyCartUpdated } from "@/lib/cartEvents";

export default function AddToCartBTN({ id }: { id: string }) {

    const [isLoading, setIsLoading] = useState(false);
    async function addProductToCart() {

        setIsLoading(true);
        const response = await CartService.addProductToCart(id);
        setIsLoading(false);
        
        notifyCartUpdated(response.data.products.length);

        toast.add({
            title: "Product added to cart",
            description: response.message,
            type: "success",
        })
    }
    return (
        <Button
            className="w-full shrink py-6"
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
