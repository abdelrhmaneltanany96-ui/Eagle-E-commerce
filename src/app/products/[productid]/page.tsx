import DetailsProduct from '@/components/product/DetailsProduct';
import { productServices } from '@/services/ProductServices';
import { h1 } from 'framer-motion/client';


type ProductDetailsProps = {
  params: Promise<{
    productid: string;
  }>;
}

export default async function ProductDetails({ params }: ProductDetailsProps) {

  const { productid } = await params;
  const product = await productServices.getProductDetails(productid); 
  console.log(product);
  return (
    <DetailsProduct product={product} />
    
  )
}
