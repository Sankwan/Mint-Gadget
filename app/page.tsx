import { ProductCard } from "@/components/ui/product-card"
import { CollectionCard } from "@/components/ui/collection-card"
import { getProducts, getCollections, getSiteConfig } from "@/lib/api"
import { Product, Collection } from "@/lib/api"
import { Hero } from "@/components/layout/hero"

export default async function Home() {
  const [products, collections] = await Promise.all([
    getProducts(),
    getCollections()
  ])

  return (
    <>
      <Hero />
      <div className="container py-16">
        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-medium tracking-tight">Collections</h2>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {collections.map((collection) => (
              <CollectionCard key={collection._id} collection={collection} />
            ))}
          </div>
        </section>

        <section className="space-y-6 pt-16">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-medium tracking-tight">Featured Products</h2>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {products.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        </section>
      </div>
    </>
  )

  //     <section className="space-y-6">
  //       <div className="flex items-center justify-between">
  //         <h2 className="text-2xl font-semibold tracking-tight">Collections</h2>
  //       </div>
  //       <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
  //         {collections.map((collection) => (
  //           <CollectionCard key={collection._id} collection={collection} />
  //         ))}
  //       </div>
  //     </section>

  //     <section className="space-y-6 pt-12">
  //       <div className="flex items-center justify-between">
  //         <h2 className="text-2xl font-semibold tracking-tight">Featured Products</h2>
  //       </div>
  //       <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
  //         {products.map((product) => (
  //           <ProductCard key={product._id} product={product} />
  //         ))}
  //       </div>
  //     </section>
  //   </div>
  // )
}