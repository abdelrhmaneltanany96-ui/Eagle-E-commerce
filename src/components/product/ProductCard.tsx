"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Heart,
  Star,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import Link from "next/link";
import { formatPrice } from "@/lib/utils";
import { Product } from "@/interfaces/product";
import AddToCartBtn from "./AddToCartBtn";

export function ProductCard({
  images,
  id,
  title,
  ratingsAverage,
  ratingsQuantity,
  price,
}: Product) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isWishlisted, setIsWishlisted] = useState(false);

  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <Card className="
      w-full max-w-sm
      overflow-hidden
      group
      bg-white
      text-[#1D2C26]
      rounded-2xl
      border border-[#E4EEE9]
      shadow-sm
      hover:shadow-xl
      hover:shadow-[#123D35]/10
      hover:-translate-y-1
      transition-all duration-300
      p-0
    ">

      {/* Image Section */}
      <div className="relative aspect-3/4 overflow-hidden bg-[#F7FAF8]">

        <motion.img
          key={currentImageIndex}
          src={images[currentImageIndex]}
          alt={`${title} - View ${currentImageIndex + 1}`}
          className="
            w-full h-full
            object-cover
            transition-transform duration-500
            group-hover:scale-105
          "
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        />

        {/* Navigation Arrows */}
        {images.length > 1 && (
          <div className="
            absolute inset-0
            flex items-center justify-between
            px-3
            opacity-0
            group-hover:opacity-100
            transition-opacity duration-300
          ">
            <Button
              variant="secondary"
              size="icon"
              className="
                h-9 w-9
                rounded-full
                bg-white/90
                text-[#123D35]
                hover:bg-[#123D35]
                hover:text-white
                shadow-md
                backdrop-blur-sm
                transition-colors
              "
              onClick={prevImage}
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>

            <Button
              variant="secondary"
              size="icon"
              className="
                h-9 w-9
                rounded-full
                bg-white/90
                text-[#123D35]
                hover:bg-[#123D35]
                hover:text-white
                shadow-md
                backdrop-blur-sm
                transition-colors
              "
              onClick={nextImage}
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        )}

        {/* Image Indicators */}
        {images.length > 1 && (
          <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-1.5">
            {images.map((_, index) => (
              <button
                key={index}
                aria-label={`Show image ${index + 1}`}
                className={`
                  h-1.5 rounded-full transition-all duration-300
                  ${
                    index === currentImageIndex
                      ? "bg-[#123D35] w-5"
                      : "bg-[#123D35]/30 w-1.5"
                  }
                `}
                onClick={(e) => {
                  e.stopPropagation();
                  setCurrentImageIndex(index);
                }}
              />
            ))}
          </div>
        )}

        {/* Wishlist Button */}
        <Button
          variant="secondary"
          size="icon"
          aria-label="Add to wishlist"
          className={`
            absolute top-3 right-3
            h-10 w-10
            rounded-full
            bg-white/90
            backdrop-blur-sm
            shadow-sm
            transition-all duration-300
            hover:scale-110
            ${
              isWishlisted
                ? "text-rose-500"
                : "text-[#123D35] hover:text-rose-500"
            }
          `}
          onClick={(e: React.MouseEvent<HTMLButtonElement>) => {
            e.stopPropagation();
            setIsWishlisted(!isWishlisted);
          }}
        >
          <Heart
            className={`h-5 w-5 ${
              isWishlisted ? "fill-rose-500" : ""
            }`}
          />
        </Button>

        {/* Free Shipping Badge */}
        {price > 500 && (
          <span className="
            absolute top-4 left-3
            rounded-full
            bg-[#DDF2E8]
            text-[#123D35]
            px-3 py-1
            text-xs font-semibold
          ">
            Free Shipping
          </span>
        )}
      </div>

      {/* Product Content */}
      <CardContent className="p-5">
        <div className="space-y-4">

          {/* Title & Rating */}
          <div>
            <Link
              href={`/products/${id}`}
              className="
                block
                text-base
                font-semibold
                text-[#123D35]
                line-clamp-1
                hover:text-[#6B987F]
                transition-colors duration-200
              "
            >
              {title}
            </Link>

            <div className="flex items-center gap-2 mt-2">

              <div className="flex items-center gap-1">
                <Star className="h-4 w-4 fill-amber-500 text-amber-500" />

                <span className="text-sm font-semibold text-[#1D2C26]">
                  {ratingsAverage}
                </span>
              </div>

              <span className="text-xs text-gray-400">
                ({ratingsQuantity} reviews)
              </span>

            </div>
          </div>

          {/* Price */}
          <div className="flex items-center gap-2">
            <span className="text-xl font-bold text-[#1D2C26]">
              {formatPrice(price)}
            </span>

            <span className="text-sm text-gray-400 line-through">
              {formatPrice(price + 200)}
            </span>
          </div>

        </div>
      </CardContent>

      {/* Footer */}
      <CardFooter className="px-5 pb-5 pt-0">
        <AddToCartBtn id={id} />
      </CardFooter>

    </Card>
  );
}