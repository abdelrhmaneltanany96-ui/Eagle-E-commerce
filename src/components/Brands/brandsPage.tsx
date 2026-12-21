import Link from "next/link";
import Brand from "@/interfaces/Brand ";

interface BrandPageProps {
  brands: Brand[];
}

export default function BrandPage({ brands }: BrandPageProps) {

  return (
    <section className="container mx-auto px-4 py-10">

      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-gray-800">
          All Brands
        </h1>
        <p className="mt-2 text-gray-500">
          Explore our popular brands
        </p>
      </div>

      <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
        {brands.map((brand) => (
          <Link
            key={brand._id}
            href={`/brands/${brand._id}`}
            className="group flex flex-col items-center rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
          >
            <div className="flex h-28 w-full items-center justify-center">
              <img
                src={brand.image}
                alt={brand.name}
                className="h-20 w-full object-contain transition-transform duration-300 group-hover:scale-110"
              />
            </div>

            <h2 className="mt-4 text-center text-base font-semibold text-gray-700">
              {brand.name}
            </h2>
          </Link>
        ))}
      </div>

    </section>
  );

}
