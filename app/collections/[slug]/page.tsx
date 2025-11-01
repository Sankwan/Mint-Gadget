import { notFound } from "next/navigation"
import Image from "next/image"
import { ProductCard } from "@/components/ui/product-card"
import { getCollectionBySlug, CollectionWithProducts, Product } from "@/lib/api"
interface PageProps {
  params: {
    slug: string
  }
  searchParams: { [key: string]: string | string[] | undefined }
}

export default async function CollectionPage({ params }: PageProps) {
  const collection = await getCollectionBySlug(params.slug)

  if (!collection) {
    notFound()
  }

  return (
    <div className="container py-8">
      <div className="relative aspect-[21/9] overflow-hidden rounded-lg">
        {collection.image && (
          <Image
            src={collection.image.asset._ref}
            alt={collection.title}
            fill
            className="object-cover"
            priority
          />
        )}
        <div className="absolute inset-0 bg-black/50" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white">
          <h1 className="text-4xl font-bold">{collection.title}</h1>
          {collection.description && (
            <p className="mt-4 max-w-3xl text-lg">{collection.description}</p>
          )}
        </div>
      </div>
      <div className="mt-16">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {collection.products?.map((product: Product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      </div>
    </div>
  )
}