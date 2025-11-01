"use client"

import { Button } from "@/components/ui/button"
import { usePathname } from 'next/navigation'
import { theme } from "@/lib/constants"

export function Hero() {
  const pathname = usePathname()
  const isHome = pathname === '/'

  return (
    <section 
      className={`relative ${isHome ? '-mt-[5rem]' : ''} min-h-[95vh] w-full px-4`}
      style={{ backgroundColor: theme.colors.mint.DEFAULT }}
    >
      <div className="container relative flex h-full min-h-[95vh] flex-col items-center justify-center text-center">
        <h1 className="max-w-4xl pt-32 text-5xl font-medium tracking-tight text-black sm:text-6xl lg:text-7xl">
          Quality goods, no compromises
        </h1>
        <div className="mt-8">
          <Button size="lg">Shop Now</Button>
        </div>
      </div>
    </section>
  )
}