import {
    Package,
    ShoppingBag,
    Wallet,
    Clock,
    ArrowRight,
    Truck,
    CreditCard,
} from "lucide-react";
import Image from "next/image";
import { Order } from "@/interfaces/Order";
import { formatPrice } from "../../lib/utils"
import { formatDate } from "../../lib/utils"
import Link from "next/link";

interface OrdersPageProps {
    orders: Order[];
}

export default function OrdersPage({ orders }: OrdersPageProps) {
    console.log("orders =", orders);
    console.log("isArray =", Array.isArray(orders));

    const totalSpent = orders.reduce(
        (total, order) => total + order.totalOrderPrice,
        0
    );

    const pendingOrders = orders.filter(
        (order) => !order.isDelivered
    ).length;



    return (
        <main className="min-h-screen bg-[#fafaf8]">
            <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:px-12">

                {/* Header */}
                <header className="mb-10">
                    <p className="mb-3 text-xs font-semibold tracking-[0.2em] text-[#63893d]">
                        MY ACCOUNT
                    </p>

                    <h1 className="text-3xl font-bold tracking-tight text-[#252b22] sm:text-4xl">
                        My Orders
                    </h1>

                    <p className="mt-3 text-sm text-[#858b80]">
                        Track and manage your recent purchases.
                    </p>
                </header>

                {/* Statistics */}
                <section className="mb-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">

                    <div className="rounded-2xl border border-[#e7e9e2] bg-white p-6">
                        <div className="mb-5 flex size-11 items-center justify-center rounded-xl bg-[#f0f4eb] text-[#63893d]">
                            <ShoppingBag size={21} />
                        </div>

                        <p className="text-sm text-[#858b80]">Total Orders</p>

                        <h2 className="mt-2 text-2xl font-bold text-[#252b22]">
                            {orders.length.toString().padStart(2, "0")}
                        </h2>
                    </div>

                    <div className="rounded-2xl border border-[#e7e9e2] bg-white p-6">
                        <div className="mb-5 flex size-11 items-center justify-center rounded-xl bg-[#f0f4eb] text-[#63893d]">
                            <Wallet size={21} />
                        </div>

                        <p className="text-sm text-[#858b80]">Total Spent</p>

                        <h2 className="mt-2 text-2xl font-bold text-[#252b22]">
                            {formatPrice(totalSpent)}
                        </h2>
                    </div>

                    <div className="rounded-2xl border border-[#e7e9e2] bg-white p-6">
                        <div className="mb-5 flex size-11 items-center justify-center rounded-xl bg-[#fff5e8] text-[#c58b38]">
                            <Clock size={21} />
                        </div>

                        <p className="text-sm text-[#858b80]">Pending Orders</p>

                        <h2 className="mt-2 text-2xl font-bold text-[#252b22]">
                            {pendingOrders.toString().padStart(2, "0")}
                        </h2>
                    </div>

                </section>

                {/* Orders List */}
                <section>
                    <div className="mb-6 flex items-center justify-between">
                        <div>
                            <h2 className="text-xl font-bold text-[#252b22]">
                                Recent Orders
                            </h2>

                            <p className="mt-1 text-sm text-[#858b80]">
                                Your purchase history
                            </p>
                        </div>

                        <span className="rounded-full bg-[#edf2e7] px-4 py-2 text-xs font-semibold text-[#63893d]">
                            {orders.length} Orders
                        </span>
                    </div>

                    {orders.length === 0 ? (
                        <div className="rounded-2xl border border-[#e7e9e2] bg-white px-6 py-16 text-center">
                            <Package className="mx-auto mb-4 text-[#a5ad9c]" size={42} />

                            <h3 className="text-lg font-bold text-[#252b22]">
                                No orders yet
                            </h3>

                            <p className="mt-2 text-sm text-[#858b80]">
                                Your orders will appear here once you make a purchase.
                            </p>
                        </div>
                    ) : (
                        <div className="space-y-5">
                            {orders.map((order) => (
                                <article
                                    key={order._id}
                                    className="overflow-hidden rounded-2xl border border-[#e7e9e2] bg-white transition hover:border-[#cbd6c0]"
                                >

                                    {/* Order Header */}
                                    <div className="flex flex-col gap-4 border-b border-[#eef0eb] px-6 py-5 sm:flex-row sm:items-center sm:justify-between">

                                        <div>
                                            <p className="text-xs text-[#858b80]">
                                                ORDER NUMBER
                                            </p>

                                            <h3 className="mt-1 font-bold text-[#252b22]">
                                                #{order.id}
                                            </h3>
                                        </div>

                                        <div>
                                            <p className="text-xs text-[#858b80]">
                                                ORDER DATE
                                            </p>

                                            <p className="mt-1 text-sm font-medium text-[#454b40]">
                                                {formatDate(order.createdAt)}
                                            </p>
                                        </div>

                                        <div className="flex flex-wrap gap-2">
                                            <span
                                                className={`rounded-full px-3 py-1.5 text-xs font-semibold ${order.isPaid
                                                    ? "bg-[#edf5e9] text-[#63893d]"
                                                    : "bg-[#fff4e5] text-[#b7791f]"
                                                    }`}
                                            >
                                                {order.isPaid ? "Paid" : "Unpaid"}
                                            </span>

                                            <span
                                                className={`rounded-full px-3 py-1.5 text-xs font-semibold ${order.isDelivered
                                                    ? "bg-[#edf5e9] text-[#63893d]"
                                                    : "bg-[#fff4e5] text-[#b7791f]"
                                                    }`}
                                            >
                                                {order.isDelivered ? "Delivered" : "Processing"}
                                            </span>
                                        </div>

                                    </div>

                                    {/* Products */}
                                    <div className="space-y-4 px-6 py-6">
                                        {order.cartItems.slice(0, 3).map((item) => (
                                            <div
                                                key={item._id}
                                                className="flex items-center gap-4"
                                            >
                                                <div className="relative size-16 shrink-0 overflow-hidden rounded-xl bg-[#f5f6f2]">
                                                    <Image
                                                        src={item.product.imageCover}
                                                        alt={item.product.title}
                                                        fill
                                                        sizes="64px"
                                                        className="object-cover object-center"
                                                    />
                                                </div>

                                                <div className="min-w-0 flex-1">
                                                    <h4 className="line-clamp-1 text-sm font-semibold text-[#252b22]">
                                                        {item.product.title}
                                                    </h4>

                                                    <p className="mt-1 text-xs text-[#858b80]">
                                                        Quantity: {item.count}
                                                    </p>
                                                </div>

                                                <p className="shrink-0 text-sm font-semibold text-[#454b40]">
                                                    {formatPrice(item.price * item.count)}
                                                </p>
                                            </div>
                                        ))}

                                        {order.cartItems.length > 3 && (
                                            <p className="text-xs font-medium text-[#63893d]">
                                                +{order.cartItems.length - 3} more products
                                            </p>
                                        )}
                                    </div>

                                    {/* Order Footer */}
                                    <div className="flex flex-col gap-4 border-t border-[#eef0eb] bg-[#fcfcfa] px-6 py-5 sm:flex-row sm:items-center sm:justify-between">

                                        <div className="flex flex-wrap items-center gap-5 text-xs text-[#858b80]">

                                            <span className="flex items-center gap-2">
                                                <CreditCard size={15} />
                                                {order.paymentMethodType}
                                            </span>

                                            <span className="flex items-center gap-2">
                                                <Truck size={15} />
                                                {order.isDelivered ? "Delivered" : "On the way"}
                                            </span>

                                        </div>

                                        <div className="flex items-center justify-between gap-5 sm:justify-end">
                                            <div>
                                                <p className="text-xs text-[#858b80]">
                                                    Total Amount
                                                </p>

                                                <p className="mt-1 text-lg font-bold text-[#63893d]">
                                                    {formatPrice(order.totalOrderPrice)}
                                                </p>
                                            </div>

                                            <Link
                                                href={`/allorders/${order._id}`}
                                                className="flex items-center gap-2 rounded-xl border border-[#dfe5d8] px-4 py-3 text-xs font-semibold text-[#63893d] transition hover:bg-[#edf2e7]"
                                            >
                                                View Details
                                                <ArrowRight size={15} />
                                            </Link>
                                        </div>

                                    </div>

                                </article>
                            ))}
                        </div>
                    )}
                </section>

            </div>
        </main>
    );
}
