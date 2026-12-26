import { CartService } from '@/services/CartServices'
import InnerCart from './innerCart';
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import LoginRequired from '../auth/LoginRequired';


export default async function Cart() {

  const session = await getServerSession(authOptions);

  
  if (!session?.accessToken) {
    return <LoginRequired />;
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
