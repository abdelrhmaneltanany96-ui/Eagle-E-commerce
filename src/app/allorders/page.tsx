import Link from "next/link";
import { ArrowRight, ShoppingBag } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { orderServices } from "@/services/OrderServices";
import OrdersPage from "./arderedPage";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export default async function Orders() {

  const session = await getServerSession(authOptions);

  if (!session?.accessToken) {
    return <div>Please sign in to view your orders.</div>;
  }

  console.log("SESSION USER:", session.user);
  console.log("USER ID:", session.user?.id);
  console.log("USER EMAIL:", session.user?.email);

  const userId = session.user?.id;

  if (!userId) {
    return <div>User ID not found.</div>;
  }

  const orders = await orderServices.getUserOrders(
    userId,
    session.accessToken
  );

  console.log("ORDERS:", orders);

  if (!Array.isArray(orders)) {
    return <div>Failed to load orders.</div>;
  }

  if (orders.length === 0) {
    return (
      <div className="container mx-auto max-w-2xl px-4 py-16">
        <Card className="shadow-none">
          <CardContent className="flex flex-col items-center justify-center px-6 py-16 text-center">
            <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-muted/60 ring-8 ring-muted/20">
              <ShoppingBag
                className="h-10 w-10 text-muted-foreground"
                strokeWidth={1.5}
              />
            </div>
            <h2 className="text-2xl font-semibold tracking-tight text-foreground">
              No Orders Yet
            </h2>
            <p className="mt-2 max-w-sm text-sm text-muted-foreground">
              You haven’t placed any orders yet.
              Explore our latest arrivals and find something you’ll love.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/products"
                className="flex items-center gap-2"
              >
                Start Shopping
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return <OrdersPage orders={orders} />;
}