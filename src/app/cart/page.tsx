import { CartService } from '@/services/CartServices'
import InnerCart from './innerCart';


export default async function Cart() {

  const cartResponse = await CartService.getLoggedUserCart();

  // return <InnerCart cartResponse={cartResponse} />
  return (
    <div className="container mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 py-10">
      <InnerCart cartResponse={cartResponse} />
    </div>
  );
}
