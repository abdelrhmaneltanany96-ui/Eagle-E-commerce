export interface Order {
    _id: string;
    id: number;

    taxPrice: number;
    shippingPrice: number;
    totalOrderPrice: number;

    paymentMethodType: string;
    isPaid: boolean;
    isDelivered: boolean;

    shippingAddress?: {
        details: string;
        city: string;
        phone: string;
    };

    cartItems: {
        _id: string;
        count: number;
        price: number;

        product: {
            _id: string;
            title: string;
            imageCover: string;
        };
    }[];

    paidAt?: string;
    createdAt: string;
    updatedAt: string;
}