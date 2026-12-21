import Brand from "@/interfaces/Brand ";

interface SpecificBrandPageProps {
  brand: Brand;
}

export default function SpecificBrandPage({
  brand,
}: SpecificBrandPageProps) {
  return (
    <section className="container mx-auto px-4 py-10">
      <div className="mx-auto max-w-md rounded-xl border p-6 text-center shadow-sm">
        <img
          src={brand.image}
          alt={brand.name}
          className="mx-auto h-40 w-full object-contain"
        />

        <h1 className="mt-5 text-2xl font-bold text-gray-800">
          {brand.name}
        </h1>

        <p className="mt-2 text-gray-500">
          {brand.slug}
        </p>
      </div>
    </section>
  );
}
