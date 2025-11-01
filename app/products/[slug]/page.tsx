import { getProductBySlug, getProducts } from '@/lib/api'
import { notFound } from 'next/navigation'
import ProductDetailsClient from '@/components/product/ProductDetailsClient'

interface PageProps {
  params: { slug: string }
}

export default async function ProductPage({ params }: PageProps) {
  const product = await getProductBySlug(params.slug)

  if (!product) return notFound()

  // fetch other products for "similar items"
  const all = await getProducts()
  const similar = all.filter((p) => p._id !== product._id).slice(0, 6)

  return (
    <div className="container py-10">
      {/* ProductDetailsClient is a client component (interactive) */}
      {/* pass serializable props */}
      <ProductDetailsClient product={product} similarProducts={similar} />
    </div>
  )
}
