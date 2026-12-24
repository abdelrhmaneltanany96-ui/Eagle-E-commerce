
import { CartResponse } from "@/interfaces/CartResponse";

class cartService {

    #BaseUrl = process.env.NEXT_PUBLIC_BASE_URL;

    async addProductToCart(productId: string , accessToken: string): Promise<CartResponse> {

        const response = await fetch(this.#BaseUrl + '/api/v2/cart', {
            method: 'POST',
            headers: {
                token: accessToken,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ productId })
        });

        const cartResponse = await response.json();
        return cartResponse;
    }


    async getLoggedUserCart(accessToken: string): Promise<CartResponse>{
        const response = await fetch(this.#BaseUrl + "/api/v2/cart" , {
            headers:{
                token: accessToken,
            }
        })

        const CartResponse = await response.json();
        return CartResponse;
    }



    async removeProductFromCart(productId: string , accessToken: string): Promise<CartResponse>{
        const response = await fetch(this.#BaseUrl + "/api/v2/cart/" + productId , {
            method: 'DELETE' ,
            headers:{
                token: accessToken,
            }
        })
        const removeResponse = await response.json();
        return removeResponse;

    }


    async clearCart(accessToken: string): Promise<CartResponse>{
        const response = await fetch(this.#BaseUrl + "/api/v2/cart/" , {
            method: 'DELETE' ,
            headers:{
                token: accessToken,
            }
        })
        const clearResponse = await response.json();
        return clearResponse;

    }

    async updateQuantity(productId: string , count :number ,accessToken: string): Promise<CartResponse>{
        const response = await fetch(this.#BaseUrl + "/api/v2/cart/" + productId , {
            method: 'PUT' ,
            headers: {
                token: accessToken,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ count })
        })
        const updateResponse = await response.json();
        return updateResponse;

    }


}

export const CartService = new cartService();