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

    async createOrder(cartid: string,shippingAddress: ShippingAddress,accessToken: string , origin: string): Promise<OrderResponse> {

        const response = await fetch(
            this.#BaseUrl + "/api/v1/orders/checkout-session/" + cartid + "?url=" + origin,
            {
                method: "POST",
                headers: {
                    token: accessToken,
                    "content-type": "application/json",
                },
                body: JSON.stringify({
                    shippingAddress
                })
            }
        );
        const orderResponse = await response.json();
        return orderResponse;
    }

    async getUserOrders(userId: string, accessToken: string) {
        const response = await fetch(
            this.#BaseUrl + "/api/v1/orders/user/" + userId,
            {
                method: "GET",
                headers: {
                    token: accessToken,
                },
            }
        );
        const UserOrdersResponse = await response.json();
        return UserOrdersResponse;
    }

    async createCashOrder(cartid: string,shippingAddress: ShippingAddress,accessToken: string) {
        const response = await fetch(
            this.#BaseUrl + "/api/v1/orders/" + cartid,
            {
                method: "POST",
                headers: {
                    token: accessToken,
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

export const orderServices = new OrderServices();