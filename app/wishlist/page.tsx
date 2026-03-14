'use client'

import { useState, useEffect } from 'react'
import { motion } from 'motion/react'
import { Heart, ShoppingBag } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Header } from '@/components/novacart/header'
import { ProductCard } from '@/components/novacart/product-card'
import { AIChatbot } from '@/components/novacart/ai-chatbot'
import { getWishlist } from '@/lib/store'
import { getProductById, Product, getTrendingProducts } from '@/lib/data/products'

export default function WishlistPage() {
  const [wishlistProducts, setWishlistProducts] = useState<Product[]>([])

  useEffect(() => {
    updateWishlist()
    window.addEventListener('wishlist-updated', updateWishlist)
    return () => window.removeEventListener('wishlist-updated', updateWishlist)
  }, [])

  const updateWishlist = () => {
    const wishlistIds = getWishlist()
    const products = wishlistIds
      .map(id => getProductById(id))
      .filter(Boolean) as Product[]
    setWishlistProducts(products)
  }

  const suggestedProducts = getTrendingProducts().slice(0, 4)

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container mx-auto px-4 pt-32 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold mb-2">My Wishlist</h1>
          <p className="text-muted-foreground">
            {wishlistProducts.length} item{wishlistProducts.length !== 1 ? 's' : ''} saved
          </p>
        </motion.div>

        {wishlistProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {wishlistProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-16"
          >
            <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-muted flex items-center justify-center">
              <Heart className="w-10 h-10 text-muted-foreground" />
            </div>
            <h2 className="text-2xl font-bold mb-2">Your wishlist is empty</h2>
            <p className="text-muted-foreground mb-8">
              Save items you love by clicking the heart icon
            </p>
            <Link href="/shop">
              <Button size="lg" className="gap-2">
                <ShoppingBag className="w-5 h-5" />
                Browse Products
              </Button>
            </Link>
          </motion.div>
        )}

        {/* Suggested Products */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-16"
        >
          <h2 className="text-2xl font-bold mb-6">You Might Like</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {suggestedProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        </motion.section>
      </main>

      <AIChatbot />
    </div>
  )
}
