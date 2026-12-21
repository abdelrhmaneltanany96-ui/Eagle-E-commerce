import { orderServices } from "@/services/OrderServices";
import OrdersPage from "./arderedPage";

export default async function Orders() {
  // temporery solution : this id static taken freom token
  const userid = "6b23d5a84324240012d13c85"
  const orders = await orderServices.getUserOrders(userid);

  return <OrdersPage orders={orders} />;
}