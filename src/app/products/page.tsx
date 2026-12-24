import { ProductCard } from '@/components/product/ProductCard';
import { productServices } from '@/services/ProductServices';
import React from 'react'

export default async function Products() {

  const products = await productServices.getProducts();

  return (
    <div className="container mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 py-10">
      <div className="grid grid-cols-1 justify-items-center sm:grid-cols-2 sm:justify-items-stretch lg:grid-cols-4 gap-5 sm:gap-6">
        {products.map((product) => (
          <ProductCard key={product.id} {...product} />
        ))}
      </div>
    </div>
  )
}   