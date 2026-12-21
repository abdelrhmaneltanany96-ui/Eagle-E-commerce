
import { CartResponse } from "@/interfaces/CartResponse";

class cartService {

    #BaseUrl = process.env.NEXT_PUBLIC_BASE_URL;
    #token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjZiMjNkNWE4NDMyNDI0MDAxMmQxM2M4NSIsIm5hbWUiOiJNb2FheiBOYXNzZXIiLCJyb2xlIjoidXNlciIsImlhdCI6MTc5NzUxMDYwMywiZXhwIjoxODA1Mjg2NjAzfQ.C4Gpi3OT42iDs0c_gzHOr_EF74FW4zawJOYyXUFHRls"

    async addProductToCart(productId: string): Promise<CartResponse> {

        const response = await fetch(this.#BaseUrl + '/api/v2/cart', {
            method: 'POST',
            headers: {
                token: this.#token,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ productId })
        });

        const cartResponse = await response.json();
        return cartResponse;
    }


    async getLoggedUserCart(): Promise<CartResponse>{
        const response = await fetch(this.#BaseUrl + "/api/v2/cart" , {
            headers:{
                token : this.#token
            }
        })

        const CartResponse = await response.json();
        return CartResponse;
    }



    async removeProductFromCart(productId: string): Promise<CartResponse>{
        const response = await fetch(this.#BaseUrl + "/api/v2/cart/" + productId , {
            method: 'DELETE' ,
            headers:{
                token : this.#token
            }
        })
        const removeResponse = await response.json();
        return removeResponse;

    }


    async clearCart(): Promise<CartResponse>{
        const response = await fetch(this.#BaseUrl + "/api/v2/cart/" , {
            method: 'DELETE' ,
            headers:{
                token : this.#token
            }
        })
        const clearResponse = await response.json();
        return clearResponse;

    }

    async updateQuantity(productId: string , count :number): Promise<CartResponse>{
        const response = await fetch(this.#BaseUrl + "/api/v2/cart/" + productId , {
            method: 'PUT' ,
            headers: {
                token: this.#token,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ count })
        })
        const updateResponse = await response.json();
        return updateResponse;

    }

    



}

export const CartService = new cartService();