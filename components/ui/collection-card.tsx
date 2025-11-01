import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { Collection } from "@/lib/api"

interface CollectionCardProps {
  collection: Collection
}

export function CollectionCard({ collection }: CollectionCardProps) {
  const { title, slug, image, description } = collection

  return (
    <Link
      href={`/collections/${slug.current}`}
      className="group relative block aspect-square overflow-hidden rounded-lg"
    >
      {image && (
        <Image
          src={image.asset._ref}
          alt={title}
          fill
          className="object-cover transition-all group-hover:scale-105"
        />
      )}
      <div className="absolute inset-0 bg-black/50 transition-opacity group-hover:bg-black/60" />
      <div className="absolute inset-0 flex flex-col items-center justify-center p-6">
        <h3 className="text-center text-2xl font-medium text-white mb-2">{title}</h3>
        <p className="text-center text-sm text-white/80">{description}</p>
      </div>
    </Link>
  )
}
