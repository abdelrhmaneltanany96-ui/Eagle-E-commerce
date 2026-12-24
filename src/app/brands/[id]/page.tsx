import { brandsServices } from "@/services/BrandsServices";
import SpecificBrandPage from "@/components/Brands/specificBrandsPage";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { productServices } from "@/services/ProductServices";
import { ProductCard } from "@/components/product/ProductCard";

interface Props {
    params: Promise<{
        id: string;
    }>;
}

export default async function BrandDetails({ params }: Props) {

    const { id } = await params;
    const brand = await brandsServices.getSpecificBrand(id);

    const products = await productServices.getProducts();
    const filteredProducts = products.filter(
        (product) => product.brand._id === brand._id
    );

    return (
        <main className="min-h-screen bg-[#fafaf8]">
            <div className="mx-auto w-full max-w-7xl px-5 py-10 sm:px-8 lg:px-12">

                {/* Brand Header */}
                <header className="mb-10">
                    <p className="mb-3 text-xs font-semibold tracking-[0.2em] text-[#63893d]">
                        EXPLORE OUR BRANDS
                    </p>

                    <h1 className="text-3xl font-bold tracking-tight text-[#20322a] sm:text-4xl">
                        {brand.name}
                        <span className="text-[#63893d]">.</span>
                    </h1>

                    <p className="mt-3 max-w-xl text-sm leading-7 text-[#747d70] sm:text-base">
                        Discover the world of {brand.name} and explore its latest products,
                        carefully selected for your everyday needs.
                    </p>
                </header>

                {/* Brand Content */}
                <section className="overflow-hidden rounded-3xl border border-[#e8ecdf]  p-5 sm:p-8 lg:p-10">
                    <SpecificBrandPage brand={brand} />
                </section>

                {/* Brand Products */}
                <section className="mt-16">
                    <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
                        <div>
                            <p className="mb-2 text-[10px] font-bold tracking-[0.2em] text-[#63893d]">
                                OUR COLLECTION
                            </p>
                            <h2 className="text-2xl font-semibold tracking-tight text-[#20322a] sm:text-3xl">
                                Explore {brand.name}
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
                                There are currently no products available for this brand.
                            </p>
                        </div>
                    )}
                </section>

                <div className="mt-10">
                    <Link
                        href="/brands"
                        className="inline-flex items-center gap-2 rounded-full border border-[#dfe5d6] px-6 py-3 text-sm font-semibold text-[#20322a] transition-all duration-300 hover:border-[#63893d] hover:bg-[#63893d] hover:text-white"
                    >
                        <ArrowLeft size={16} />
                        Back to Brands
                    </Link>
                </div>

            </div>
        </main>
    );
}