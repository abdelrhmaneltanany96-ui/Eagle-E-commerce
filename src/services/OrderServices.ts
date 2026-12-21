type ShippingAddress = {
    details: string,
    phone: string,
    city: string
}

type OrderResponse = {
    session: {
        cancel_url: string,
        succes_url: string,
        url: string
    },
    status: string
}

class OrderServices {

    #BaseUrl = process.env.NEXT_PUBLIC_BASE_URL;
    #token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjZiMjNkNWE4NDMyNDI0MDAxMmQxM2M4NSIsIm5hbWUiOiJNb2FheiBOYXNzZXIiLCJyb2xlIjoidXNlciIsImlhdCI6MTc5NzUxMDYwMywiZXhwIjoxODA1Mjg2NjAzfQ.C4Gpi3OT42iDs0c_gzHOr_EF74FW4zawJOYyXUFHRls"

    async createOrder(cartid: string, shippingAddress: ShippingAddress): Promise<OrderResponse> {
        const response = await fetch(this.#BaseUrl + "/api/v1/orders/checkout-session/" + cartid + "?url=http://localhost:3000", {
            method: "post",
            headers: {
                token: this.#token,
                'content-type': 'application/json',
            },
            body: JSON.stringify({
                shippingAddress
            })
        })

        const orderResponse = await response.json()
        return orderResponse

    }

    async getUserOrders(userId: string) {
        const response = await fetch(this.#BaseUrl + "/api/v1/orders/user/" + userId,
            {
                method: "GET",
                headers: {
                    token: this.#token,
                },
            }
        );

        const UserOrdersResponse = await response.json();
        return UserOrdersResponse;
    }

    async createCashOrder ( cartid: string , shippingAddress: ShippingAddress ) {
        const response = await fetch( this.#BaseUrl + "/api/v1/orders/" + cartid,
            {
                method: "POST",
                headers: {
                    token: this.#token,
                    "content-type": "application/json",
                },
                body: JSON.stringify({
                    shippingAddress,
                }),
            }
        );

        const CashOrderResponse = await response.json();
        return CashOrderResponse;
    }

}

export const orderServices = new OrderServices()
