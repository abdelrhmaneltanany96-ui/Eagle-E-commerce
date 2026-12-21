import { brandsServices } from '@/services/BrandsServices'
import BrandPage from "../../components/Brands/brandsPage"

export default async function Brands() {

  const brands = await brandsServices.getAllBrands();

  return (
    <div className="container mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 py-10">
      <BrandPage brands={brands} />
    </div>
  );
}