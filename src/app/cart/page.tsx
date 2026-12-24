import { CartService } from '@/services/CartServices'
import InnerCart from './innerCart';
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";


export default async function Cart() {

  const session = await getServerSession(authOptions);


  console.log("SERVER SESSION:", session);
  console.log("ACCESS TOKEN:", session?.accessToken);

  
  if (!session?.accessToken) {
    return <div>Please login first</div>;
  }

  const cartResponse = await CartService.getLoggedUserCart(
    session.accessToken
  );

  return (
    <div className="container mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 py-10">
      <InnerCart cartResponse={cartResponse} />
    </div>
  );
}
