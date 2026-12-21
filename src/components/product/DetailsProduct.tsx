"use client";
import { formatPrice } from "@/lib/utils";
import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Product } from "@/interfaces/product";
import AddToCartBtn from "./AddToCartBtn";
import { ArrowLeft } from "lucide-react"



const HeartIcon = ({ filled = false, className = "w-6 h-6" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill={filled ? "currentColor" : "none"}
    stroke="currentColor"
    strokeWidth={filled ? "0" : "1.5"}
    className={className}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"
    />
  </svg>
);



const ArrowRightIcon = ({ className = "w-5 h-5" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
  >
    <path
      fillRule="evenodd"
      d="M12.97 3.97a.75.75 0 011.06 0l7.5 7.5a.75.75 0 010 1.06l-7.5 7.5a.75.75 0 11-1.06-1.06l6.22-6.22H3a.75.75 0 010-1.5h16.19l-6.22-6.22a.75.75 0 010-1.06z"
      clipRule="evenodd"
    />
  </svg>
);


const ArrowLeftIcon = ({ className = "w-5 h-5" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
  >
    <path
      fillRule="evenodd"
      d="M11.03 3.97a.75.75 0 010 1.06l-6.22 6.22H21a.75.75 0 010 1.5H4.81l6.22 6.22a.75.75 0 11-1.06 1.06l-7.5-7.5a.75.75 0 010-1.06l7.5-7.5a.75.75 0 011.06 0z"
      clipRule="evenodd"
    />
  </svg>
);



// --- Main Component ---
export default function ProductDetail({ product }: { product: Product }) {


  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [activeTab, setActiveTab] = useState("description");


  // Handle image navigation
  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev + 1) % product.images.length);
  };


  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImageIndex(
      (prev) => (prev - 1 + product.images.length) % product.images.length,
    );
  };


  return (


    <div className="bg-white dark:bg-gray-900 min-h-screen p-4 sm:p-6 lg:p-8 font-sans">

      <div className="max-w-7xl mx-auto">

        {/* Breadcrumb */}
        <nav className="mb-6">
          <ol className="flex items-center space-x-1 text-sm">
            <li>
              <Link
                href="/products"
                className="text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300"
              >
                Home
              </Link>
            </li>
            <li className="text-gray-500 dark:text-gray-400">/</li>
            <li>
              <a
                href="#"
                className="text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300"
              >
                {product.category.name}
              </a>
            </li>
            <li className="text-gray-500 dark:text-gray-400">/</li>
            <li>
              <a
                href="#"
                className="text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300"
              >
                {product.subcategory[0].name}
              </a>
            </li>
            <li className="text-gray-500 dark:text-gray-400">/</li>
            <li className="text-gray-900 dark:text-gray-200 font-medium">
              {product.title}
            </li>
          </ol>
        </nav>



        <div className="grid grid-cols-1 lg:grid-cols-3 gap-x-12 gap-y-8">
          {/* Product Gallery */}
          <div className="relative">

            {/* Main Image */}
            <div className="relative aspect-square overflow-hidden rounded-2xl bg-gray-100 dark:bg-gray-800 mb-4">
              <motion.img
                key={currentImageIndex}
                src={product.images[currentImageIndex]}
                alt={`${product.title} - View ${currentImageIndex + 1}`}
                className="object-cover w-full h-full"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              />

              {/* Navigation buttons */}
              <button
                onClick={prevImage}
                className="absolute top-1/2 left-4 -translate-y-1/2 bg-white dark:bg-gray-800 rounded-full p-2 shadow-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                aria-label="Previous image"
              >
                <ArrowLeftIcon className="w-5 h-5 text-gray-700 dark:text-gray-300" />
              </button>

              <button
                onClick={nextImage}
                className="absolute top-1/2 right-4 -translate-y-1/2 bg-white dark:bg-gray-800 rounded-full p-2 shadow-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                aria-label="Next image"
              >
                <ArrowRightIcon className="w-5 h-5 text-gray-700 dark:text-gray-300" />
              </button>

            </div>

            {/* Thumbnails */}
            <div className="grid grid-cols-4 gap-4">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentImageIndex(idx)}
                  className={`aspect-square rounded-lg overflow-hidden ${currentImageIndex === idx
                    ? "ring-2 ring-indigo-600 dark:ring-indigo-400"
                    : "ring-1 ring-gray-200 dark:ring-gray-700"
                    }`}
                >
                  <img
                    src={img}
                    alt={`Thumbnail ${idx + 1}`}
                    className="object-cover h-full w-full"
                  />
                </button>
              ))}
            </div>

          </div>


          {/* Product Info */}
          <div className="col-span-2">

            <div className="mb-2 flex justify-between items-start ">
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-1">
                  {product.title}
                </h1>
              </div>


              <button
                onClick={() => setIsWishlisted(!isWishlisted)}
                className={`p-2 rounded-full ${isWishlisted
                  ? "text-red-500 dark:text-red-400 bg-red-50 dark:bg-red-900/20"
                  : "text-gray-400 dark:text-gray-500 hover:text-red-500 dark:hover:text-red-400"
                  }`}
                aria-label={
                  isWishlisted ? "Remove from wishlist" : "Add to wishlist"
                }
              >
                <HeartIcon filled={isWishlisted} className="w-6 h-6" />
              </button>


            </div>

            <div className="mt-4 mb-6">
              <span className="text-2xl font-bold text-gray-900 dark:text-white">
                {formatPrice(product.price)}
              </span>
              <span className="ml-2 text-sm text-green-600 dark:text-green-400">
                {product.quantity > 0 ? "In stock" : "Out of stock"}
              </span>
            </div>

            {/* Tabs */}
            <div className="mb-6 border-b border-gray-200 dark:border-gray-700">
              <nav
                className="flex space-x-8"
                aria-label="Product information tabs"
              >
                {["description", "details", "shipping"].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`py-4 px-1 border-b-2 font-medium text-sm ${activeTab === tab
                      ? "border-indigo-600 text-indigo-600 dark:border-indigo-400 dark:text-indigo-400"
                      : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-300 dark:hover:border-gray-600"
                      }`}
                  >
                    {tab.charAt(0).toUpperCase() + tab.slice(1)}
                  </button>
                ))}
              </nav>
            </div>

            {/* Tab content */}
            <div className="mb-8">
              {activeTab === "description" && (
                <div>
                  <p className="text-gray-700 dark:text-gray-300 mb-4">
                    {product.description}
                  </p>
                </div>
              )}

              {activeTab === "details" && (
                <div className="whitespace-pre-wrap text-gray-700 dark:text-gray-300">
                  {product.description}
                </div>
              )}
            </div>



            {/*Add to Cart */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <AddToCartBtn id={product._id} />

              <Link
                href="/products"
                className="inline-flex items-center justify-center gap-2 rounded-md border border-black bg-white px-6 py-3 text-sm font-semibold text-black transition-all duration-400 hover:bg-black hover:text-white"
              >
                <ArrowLeft size={17} />
                Back to Products
              </Link>
            </div>


          </div>
        </div>


      </div>

    </div>
  );
}