import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { Product } from "@/lib/api"
import { Button } from "./button"

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const { title, slug, defaultProductVariant, description } = product
  const { price, images } = defaultProductVariant

  return (
    <div className="group relative rounded-lg border p-2 transition-all hover:shadow">
      <Link href={`/products/${slug.current}`} className="block">
        <div className="relative aspect-square overflow-hidden rounded-lg">
          {images?.[0] && (
            <Image
              src={images[0].asset._ref}
              alt={title}
              fill
              className="object-cover transition-all group-hover:scale-105"
            />
          )}
        </div>
        <div className="p-4">
          <h3 className="font-medium">{title}</h3>
          <p className="mt-1 text-sm text-muted-foreground line-clamp-2">{description}</p>
          <p className="mt-2 font-semibold">${price.toFixed(2)}</p>
        </div>
        <div className="absolute bottom-4 right-4 opacity-0 transition-opacity group-hover:opacity-100">
          <Button size="sm">View Details</Button>
        </div>
      </Link>
    </div>
  )
}