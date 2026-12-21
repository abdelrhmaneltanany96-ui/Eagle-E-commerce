"use client"
import { formatPrice } from "@/lib/utils";
import { Button } from "../ui/button";
import { Loader2, Minus, Plus, Trash2 } from "lucide-react";
import { AspectRatio } from "../ui/aspect-ratio";
import Link from "next/link";
import { useState } from "react";
import { count } from "console";


type item = {
    product: { imageCover: string; title: string , _id:string , quantity:number};
    count: number;
    price: number;
    _id: string;
  };

type cartProductProps = {
  item: item
  removeItem: ( productId :string ) => Promise<void>
  updateQuantity :( productId :string , count :number) => Promise<void>

}


export default function CartProduct({item , removeItem , updateQuantity}: cartProductProps) {

  const [isDeleting , setIsDeleting] = useState(false)
  const [isIncreasing , setIsIncreasing] = useState(false)
  const [isDecreasing , setIsDecreasing] = useState(false)

  function handleRemoveItem() {
    setIsDeleting(false)
    removeItem(item.product._id)
    setIsDeleting(true)
  }

  async function handleUpdateQuantity(count: number){
    if(count>item.count){
      setIsIncreasing(true)
    }
    else{
      setIsDecreasing(true)
    }
    await updateQuantity(item.product._id, count)
    setIsIncreasing(false)
    setIsDecreasing(false)
  }

  return (
    <div className="flex gap-4 rounded-lg border bg-card p-4">
      <div className="w-24 shrink-0">
        <AspectRatio ratio={1} className="overflow-hidden rounded-md bg-muted">
          <img src={item.product.imageCover} alt={"ProductIMG"} className="size-full object-cover" />
        </AspectRatio>
      </div>

      <div className="flex flex-1 flex-col justify-between">
        <div>
          <Link href={"/products/" + "id"} className="font-medium">
            {item.product.title}
          </Link>
        </div>

        <div className="flex items-center gap-2">
          <Button onClick={() => handleUpdateQuantity( item.count - 1 )} disabled={item.count==1 || isDecreasing} variant="outline" size="icon" className="size-8">
            {isDecreasing ? (
              <Loader2 className="size-3 animate-spin" />
            ) : (
              <Minus className="size-3" />
            )}
          </Button>
          <span className="w-8 text-center">{item.count}</span>
          <Button onClick={() => handleUpdateQuantity( item.count + 1 )} disabled={item.count == item.product.quantity || isIncreasing} variant="outline" size="icon" className="size-8">
            {isIncreasing ? (
              <Loader2 className="size-3 animate-spin" />
            ) : (
              <Plus className="size-3" />
            )}
          </Button>
        </div>
      </div>

      <div className="flex flex-col items-end justify-between">
        <div className="text-right">
          <p className="font-semibold">
            {formatPrice(item.price * item.count)}
          </p>
          <p className="text-sm text-muted-foreground">
            {formatPrice(item.price)} each
          </p>
        </div>
        <Button disabled={isDeleting} onClick={handleRemoveItem} variant="ghost" size="sm" className="text-muted-foreground">
          {isDeleting ? (
            <Loader2 className="mr-1 size-4 animate-spin" />
          ) : (
            <Trash2 className="mr-1 size-4" />
          )}
          Remove
        </Button>
      </div>
    </div>
  );
}