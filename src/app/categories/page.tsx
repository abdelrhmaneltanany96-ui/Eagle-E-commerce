import { CategoryServices } from '@/services/CategoryServices'
import Image from 'next/image'
import type { Category } from '../../interfaces/Category '
import Link from "next/link";

export default async function Categories() {

  const categoryResponse = await CategoryServices.getAllCategories();

  return (
    <main className="min-h-screen bg-[#fafaf8] py-12">
      <div className="container mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="mb-10">
          <p className="mb-3 text-[10px] font-bold tracking-[0.2em] text-[#63893d]">
            EXPLORE OUR COLLECTION
          </p>
          <h1 className="text-3xl font-semibold tracking-[-0.055em] text-[#20322a] sm:text-5xl">
            All Categories.
          </h1>
          <p className="mt-4 max-w-lg text-sm leading-7 text-[#747d70]">
            Explore our carefully selected categories and find exactly what
            you are looking for.
          </p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {(Array.isArray(categoryResponse)
            ? categoryResponse
            : (categoryResponse as unknown as { data: Category[] }).data
          ).map((category: Category) => (
            <div
              key={category._id}
              className="overflow-hidden rounded-2xl border border-[#e7eadf] bg-white"
            >
              <div className="relative h-56 bg-[#e9efdf]">
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  unoptimized
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover"
                />
              </div>
              <div className="p-5">
                <h2 className="text-lg font-semibold text-[#20322a]">
                  {category.name}
                </h2>
                <Link
                  href={`/categories/${category._id}`}
                  className="mt-2 inline-block text-xs text-[#899083] transition-all hover:font-bold hover:text-[#63893d] hover:underline"
                >
                  Explore {category.name} collection
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
