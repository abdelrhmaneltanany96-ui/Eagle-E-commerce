import { CategoryServices } from "@/services/CategoryServices";
import Image from "next/image";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { productServices } from "@/services/ProductServices";
import { ProductCard } from "@/components/product/ProductCard";

export default async function Page({
    params,
}: {
    params: Promise<{ categoryid: string }>;
}) {
    const { categoryid } = await params;

    const specificResponse = await CategoryServices.GetSpecificCategory(categoryid);
    const category = specificResponse.data;


    if (!category) {
        notFound();
    }

    const products = await productServices.getProducts();
    const filteredProducts = products.filter(
        (product) => product.category._id === category._id
    );


    

    return (
        <main className="min-h-screen bg-[#fafaf8] py-12">
            <div className="container mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
                <div className="mb-10">
                    <p className="mb-3 text-[10px] font-bold tracking-[0.2em] text-[#63893d]">
                        EXPLORE OUR COLLECTION
                    </p>

                    <h1 className="text-3xl font-semibold tracking-[-0.055em] text-[#20322a] sm:text-5xl">
                        {category.name}
                    </h1>

                    <p className="mt-4 max-w-lg text-sm leading-7 text-[#747d70]">
                        Discover our {category.name} collection and explore
                        products selected for your everyday needs.
                    </p>
                </div>

                <div className="relative h-[350px] overflow-hidden rounded-3xl sm:h-[450px]">
                    {category.image && (
                        <Image
                            src={category.image}
                            alt={category.name}
                            fill
                            unoptimized
                            priority
                            sizes="(max-width: 768px) 100vw, 1200px"
                            className="object-scale-down"
                        />
                    )}
                </div>

                <div className="mt-8 grid gap-5 sm:grid-cols-2">
                    <div className="rounded-2xl border border-[#e7eadf] bg-white p-6">
                        <p className="text-xs font-semibold tracking-widest text-[#899083]">
                            CATEGORY NAME
                        </p>
                        <h2 className="mt-3 text-xl font-semibold text-[#20322a]">
                            {category.name}
                        </h2>
                    </div>

                    <div className="rounded-2xl border border-[#e7eadf] bg-white p-6">
                        <p className="text-xs font-semibold tracking-widest text-[#899083]">
                            CATEGORY SLUG
                        </p>
                        <h2 className="mt-3 text-xl font-semibold text-[#20322a]">
                            {category.slug}
                        </h2>
                    </div>
                </div>

                <div className="mt-10">
                    <Link
                        href="/categories"
                        className="inline-flex items-center gap-2 rounded-full border border-[#dfe5d6] px-6 py-3 text-sm font-semibold text-[#20322a] transition-all duration-300 hover:border-[#63893d] hover:bg-[#63893d] hover:text-white"
                    >
                        <ArrowLeft size={16} />
                        Back to Categories
                    </Link>
                </div>

                <section className="mt-16">
                    <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
                        <div>
                            <p className="mb-2 text-[10px] font-bold tracking-[0.2em] text-[#63893d]">
                                OUR COLLECTION
                            </p>
                            <h2 className="text-2xl font-semibold tracking-tight text-[#20322a] sm:text-3xl">
                                Explore {category.name}
                            </h2>
                        </div>
                        <p className="text-sm text-[#899083]">
                            {filteredProducts.length} Products Available
                        </p>
                    </div>
                    {filteredProducts.length > 0 ? (
                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4 justify-items-center sm:justify-items-stretch">
                            {filteredProducts.map((product) => (
                                <ProductCard key={product.id} {...product} />
                            ))}
                        </div>
                    ) : (
                        <div className="rounded-2xl border border-[#e7eadf] bg-white px-6 py-16 text-center">
                            <h3 className="text-xl font-semibold text-[#20322a]">
                                No Products Found
                            </h3>
                            <p className="mt-2 text-sm text-[#899083]">
                                There are currently no products available in this category.
                            </p>
                        </div>
                    )}
                </section>

            </div>


        </main>
    );
}
