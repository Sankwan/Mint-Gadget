"use client"

import React, { useMemo, useState } from 'react'
import Link from 'next/link'
import { Product } from '@/lib/api'
import { Button } from '@/components/ui/button'
import { theme } from '@/lib/constants'

interface Props {
  product: Product
  similarProducts: Product[]
}

export default function ProductDetailsClient({ product, similarProducts }: Props) {
  const images = product.defaultProductVariant.images?.map((i) => i.asset._ref) || []
  const [index, setIndex] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const sizes = ['S', 'M', 'L', 'XL']
  const colors = [
    { name: 'Black', value: '#000000' },
    { name: 'White', value: '#FFFFFF' },
    { name: 'Mint', value: theme.colors.mint.DEFAULT },
  ]
  const [selectedSize, setSelectedSize] = useState<string | null>(sizes[1])
  const [selectedColor, setSelectedColor] = useState<string | null>(colors[2].name)
  const [adding, setAdding] = useState(false)
  const price = product.defaultProductVariant.price

  const thumbnails = useMemo(() => images, [images])

  function prev() {
    setIndex((i) => (i - 1 + images.length) % images.length)
  }
  function next() {
    setIndex((i) => (i + 1) % images.length)
  }

  function addToCart() {
    setAdding(true)
    // simulate async add
    setTimeout(() => {
      setAdding(false)
      alert(`${product.title} added to cart (x${quantity})`)
    }, 500)
  }

  return (
    <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
      <div className="md:col-span-2">
        <div className="relative">
          <div className="relative h-[60vh] w-full overflow-hidden rounded-lg bg-gray-100">
            {images[index] ? (
              // use plain img to avoid Next image loader domain issues
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={images[index]}
                alt={`${product.title} ${index + 1}`}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full items-center justify-center">No image</div>
            )}
            <button
              aria-label="previous"
              onClick={prev}
              className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/80 p-2 shadow"
            >
              ‹
            </button>
            <button
              aria-label="next"
              onClick={next}
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/80 p-2 shadow"
            >
              ›
            </button>
          </div>

          <div className="mt-4 grid grid-cols-5 gap-2">
            {thumbnails.map((src, i) => (
              <button
                key={src + i}
                onClick={() => setIndex(i)}
                className={`relative h-20 w-full overflow-hidden rounded-md border ${
                  i === index ? 'ring-2 ring-offset-2 ring-black' : 'ring-0'
                }`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={src} alt={`${product.title} ${i + 1}`} className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 space-y-6">
          <h2 className="text-2xl font-semibold">Description</h2>
          <p className="text-muted-foreground">{product.description}</p>
        </div>

        <div className="mt-8">
          <h3 className="mb-4 text-lg font-medium">Reviews</h3>
          <div className="space-y-4">
            {/* static mock reviews */}
            {[
              { id: 1, name: 'Alex', rating: 5, text: 'Fantastic product. Highly recommend.' },
              { id: 2, name: 'Jordan', rating: 4, text: 'Great quality, fast shipping.' },
            ].map((r) => (
              <div key={r.id} className="rounded-lg border p-4">
                <div className="flex items-center justify-between">
                  <div className="font-medium">{r.name}</div>
                  <div className="text-sm text-muted-foreground">{r.rating} / 5</div>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">{r.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <aside className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold">{product.title}</h1>
          <div className="mt-2 text-2xl font-semibold">${price.toFixed(2)}</div>
        </div>

        <div>
          <h4 className="mb-2 text-sm font-medium">Size</h4>
          <div className="flex flex-wrap gap-2">
            {sizes.map((s) => (
              <button
                key={s}
                onClick={() => setSelectedSize(s)}
                className={`rounded-full border px-3 py-1 text-sm ${
                  selectedSize === s ? 'bg-black text-white' : 'bg-white'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        <div>
          <h4 className="mb-2 text-sm font-medium">Color</h4>
          <div className="flex gap-2">
            {colors.map((c) => (
              <button
                key={c.name}
                onClick={() => setSelectedColor(c.name)}
                title={c.name}
                className={`h-8 w-8 rounded-full ring-1 ring-offset-1 ${
                  selectedColor === c.name ? 'ring-black' : 'ring-0'
                }`}
                style={{ background: c.value }}
              />
            ))}
          </div>
        </div>

        <div>
          <h4 className="mb-2 text-sm font-medium">Quantity</h4>
          <div className="flex items-center gap-2">
            <button className="rounded-full border px-3 py-1" onClick={() => setQuantity((q) => Math.max(1, q - 1))}>-</button>
            <div className="w-10 text-center">{quantity}</div>
            <button className="rounded-full border px-3 py-1" onClick={() => setQuantity((q) => q + 1)}>+</button>
          </div>
        </div>

        <div>
          <Button size="lg" className="w-full" onClick={addToCart} disabled={adding}>
            {adding ? 'Adding…' : 'Add to cart'}
          </Button>
        </div>

        <div>
          <h4 className="mb-2 text-sm font-medium">Similar items</h4>
          <div className="grid gap-3">
            {similarProducts.map((p) => (
              <Link key={p._id} href={`/products/${p.slug.current}`} className="flex items-center gap-3">
                <div className="h-16 w-16 overflow-hidden rounded-md bg-gray-100">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.defaultProductVariant.images?.[0]?.asset._ref} alt={p.title} className="h-full w-full object-cover" />
                </div>
                <div>
                  <div className="text-sm font-medium">{p.title}</div>
                  <div className="text-sm text-muted-foreground">${p.defaultProductVariant.price.toFixed(2)}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </aside>
    </div>
  )
}
