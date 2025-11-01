'use client'

import Link from 'next/link'
import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger } from '../ui/navigation-menu'
import { cn } from '@/lib/utils'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useEffect, useState } from 'react'
import { Button } from '../ui/button'

export function Header() {
  const { scrollY } = useScroll()
  const [isScrolled, setIsScrolled] = useState(false)

  // Transform values based on scroll
  const headerHeight = useTransform(scrollY, [0, 50], ['5rem', '3.5rem'])
  const headerBg = useTransform(
    scrollY,
    [0, 50],
    ['rgba(0, 0, 0, 0)', 'rgba(255, 255, 255, 0.95)']
  )
  const textColor = useTransform(
    scrollY,
    [0, 50],
    ['rgba(255, 255, 255, 1)', 'rgba(0, 0, 0, 1)']
  )
  const borderOpacity = useTransform(scrollY, [0, 50], [0, 1])

  useEffect(() => {
    const unsubscribe = scrollY.on('change', (latest) => {
      setIsScrolled(latest > 50)
    })
    return () => unsubscribe()
  }, [scrollY])

  return (
    <motion.header
      style={{
        backgroundColor: headerBg,
        height: headerHeight,
        borderBottom: borderOpacity.get() === 0 ? 'none' : '1px solid var(--border)',
      }}
      className="sticky top-0 z-50 w-full backdrop-blur supports-[backdrop-filter]:bg-background/60"
    >
      <div className="container flex h-full items-center">
        <div className="mr-4 flex items-center flex-1">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <motion.span 
              style={{ color: textColor }} 
              className="text-xl font-bold">
              MINT GADGET
            </motion.span>
          </Link>
          <motion.div style={{ color: textColor }} className="hidden md:flex space-x-6">
            <NavigationMenu>
              <NavigationMenuList>
                <NavigationMenuItem>
                  <NavigationMenuTrigger 
                    style={{ color: textColor.get() }}
                    className="bg-transparent">
                    Products
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px]">
                      <li className="row-span-3">
                        <NavigationMenuLink asChild>
                          <a
                            className="flex h-full w-full select-none flex-col justify-end rounded-md bg-gradient-to-b from-muted/50 to-muted p-6 no-underline outline-none focus:shadow-md"
                            href="/products"
                          >
                            <div className="mb-2 mt-4 text-lg font-medium">
                              All Products
                            </div>
                            <p className="text-sm leading-tight text-muted-foreground">
                              Browse our entire collection of products.
                            </p>
                          </a>
                        </NavigationMenuLink>
                      </li>
                      <ListItem href="/category/gadgets" title="Gadgets">
                        Smart devices and electronic accessories.
                      </ListItem>
                      <ListItem href="/category/accessories" title="Accessories">
                        Cases, covers, and protection gear.
                      </ListItem>
                      <ListItem href="/category/wearables" title="Wearables">
                        Smartwatches and fitness trackers.
                      </ListItem>
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>
                <NavigationMenuItem>
                  <Link href="/collections" passHref>
                    <NavigationMenuLink className={cn(
                      'group inline-flex h-9 w-max items-center justify-center rounded-full px-4 py-2 text-sm font-medium transition-colors',
                      'hover:bg-white/10 focus:bg-white/10',
                      'data-[active]:bg-white/10 data-[state=open]:bg-white/10'
                    )}>
                      Collections
                    </NavigationMenuLink>
                  </Link>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>
          </motion.div>
          <div className="flex items-center ml-auto space-x-4">
            <motion.div style={{ color: textColor }}>
              <Button 
                variant={isScrolled ? "outline" : "outline-white"} 
                size="sm" 
                className="hidden sm:flex">
                United States (USD $)
              </Button>
            </motion.div>
            <Button size="sm" className="relative">
              Cart{" "}
              <span className="ml-2 flex h-5 w-5 items-center justify-center rounded-full bg-white text-xs font-medium text-black">
                0
              </span>
            </Button>
          </div>
        </div>
      </div>
    </motion.header>
  )
}

const ListItem = ({ className, title, children, href, ...props }: React.ComponentPropsWithoutRef<'a'> & { title: string }) => {
  return (
    <li>
      <NavigationMenuLink asChild>
        <Link
          href={href ?? '#'}
          className={cn(
            'block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground',
            className
          )}
          {...props}
        >
          <div className="text-sm font-medium leading-none">{title}</div>
          <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
            {children}
          </p>
        </Link>
      </NavigationMenuLink>
    </li>
  )
}