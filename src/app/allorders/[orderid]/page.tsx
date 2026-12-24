import { orderServices } from "@/services/OrderServices";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react"
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";

interface OrderDetailsPageProps {
    params: Promise<{
        orderid: string;
    }>;
}

type itemType = {
    _id: string;
    product: { title: string };
    count: number;
    price: number;
}

export default async function OrderDetailsPage({ params }: OrderDetailsPageProps) {

    const { orderid } = await params;

    const session = await getServerSession(authOptions);

    if (!session?.accessToken || !session.user?.id) {
        redirect("/auth/signin");
    }

    const orders = await orderServices.getUserOrders(
        session.user.id,
        session.accessToken
    );
    const order = orders.find(
        (item: { _id: string }) => item._id === orderid
    );

    if (!order) {
        notFound();
    }

    return (
        <main className="min-h-screen bg-[#fafaf8]">
            <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:px-12">

                <p className="mb-3 text-xs font-semibold tracking-[0.2em] text-[#63893d]">
                    MY ACCOUNT / ORDERS
                </p>

                <h1 className="text-3xl font-bold text-[#252b22]">
                    Order Details
                </h1>

                <p className="mt-3 text-sm text-[#858b80]">
                    Order #{order.id}
                </p>

                {/* Order Information */}
                <section className="mt-10 rounded-2xl border border-[#e7e9e2] bg-white p-6">
                    <h2 className="mb-6 text-lg font-bold text-[#252b22]">
                        Order Information
                    </h2>

                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

                        <div>
                            <p className="text-xs text-[#858b80]">Order Date</p>
                            <p className="mt-2 font-semibold text-[#252b22]">
                                {new Date(order.createdAt).toLocaleDateString()}
                            </p>
                        </div>

                        <div>
                            <p className="text-xs text-[#858b80]">Payment Method</p>
                            <p className="mt-2 font-semibold text-[#252b22]">
                                {order.paymentMethodType}
                            </p>
                        </div>

                        <div>
                            <p className="text-xs text-[#858b80]">Total Amount</p>
                            <p className="mt-2 font-semibold text-[#63893d]">
                                {order.totalOrderPrice.toLocaleString()} EGP
                            </p>
                        </div>

                        <div>
                            <p className="text-xs text-[#858b80]">Payment Status</p>
                            <p className="mt-2 font-semibold text-[#252b22]">
                                {order.isPaid ? "Paid" : "Unpaid"}
                            </p>
                        </div>

                        <div>
                            <p className="text-xs text-[#858b80]">Delivery Status</p>
                            <p className="mt-2 font-semibold text-[#252b22]">
                                {order.isDelivered ? "Delivered" : "Processing"}
                            </p>
                        </div>

                    </div>
                </section>

                {/* Products */}
                <section className="mt-8 rounded-2xl border border-[#e7e9e2] bg-white p-6">
                    <h2 className="mb-6 text-lg font-bold text-[#252b22]">
                        Ordered Products
                    </h2>

                    <div className="space-y-5">
                        {order.cartItems.map((item: itemType) => (
                            <div
                                key={item._id}
                                className="flex items-center justify-between gap-4 border-b border-[#eef0eb] pb-5 last:border-0 last:pb-0"
                            >
                                <div className="min-w-0">
                                    <h3 className="font-semibold text-[#252b22]">
                                        {item.product.title}
                                    </h3>

                                    <p className="mt-1 text-sm text-[#858b80]">
                                        Quantity: {item.count}
                                    </p>
                                </div>

                                <p className="shrink-0 font-semibold text-[#63893d]">
                                    {(item.price * item.count).toLocaleString()} EGP
                                </p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Shipping Address */}
                {order.shippingAddress && (
                    <section className="mt-8 rounded-2xl border border-[#e7e9e2] bg-white p-6">
                        <h2 className="mb-5 text-lg font-bold text-[#252b22]">
                            Shipping Address
                        </h2>

                        <p className="text-sm text-[#858b80]">
                            {order.shippingAddress.details}
                        </p>

                        <p className="mt-2 text-sm text-[#858b80]">
                            {order.shippingAddress.city}
                        </p>

                        <p className="mt-2 text-sm text-[#858b80]">
                            {order.shippingAddress.phone}
                        </p>
                    </section>
                )}

                <div className=" pt-8">
                    <Link
                        href="/allorders"
                        className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#d9dfd3] bg-white px-5 py-2.5 text-sm font-semibold text-[#63893d] shadow-sm transition-all duration-200 hover:border-[#63893d] hover:bg-[#eaf1e0] hover:shadow-md"
                    >
                        <ArrowLeft size={17} className="transition-transform duration-200 group-hover:-translate-x-1" />
                        Back to Orders
                    </Link>
                </div>

            </div>
        </main>
    );
}
