'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion } from 'motion/react'
import { Heart, ShoppingCart, Star, Eye, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'
import { Product } from '@/lib/data/products'
import { addToCart, toggleWishlist, isInWishlist } from '@/lib/store'
import { toast } from 'sonner'
import { cn } from '@/lib/utils'

interface ProductCardProps {
  product: Product
  index?: number
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const [isWishlisted, setIsWishlisted] = useState(() => isInWishlist(product.id))
  const [isHovered, setIsHovered] = useState(false)
  const [imageLoaded, setImageLoaded] = useState(false)

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    addToCart(product)
    toast.success(`${product.name} added to cart!`, {
      description: `₹${product.price} × 1`,
      action: {
        label: 'View Cart',
        onClick: () => window.location.href = '/cart'
      }
    })
  }

  const handleToggleWishlist = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    const newState = toggleWishlist(product.id)
    setIsWishlisted(newState)
    toast.success(newState ? 'Added to wishlist' : 'Removed from wishlist')
  }

  const discount = product.originalPrice 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.3 }}
    >
      <Link href={`/product/${product.id}`}>
        <Card 
          className={cn(
            'group relative overflow-hidden border-0 bg-card/50 hover:bg-card transition-all duration-300',
            'hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-1'
          )}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {/* Badges */}
          <div className="absolute top-3 left-3 z-10 flex flex-col gap-1.5">
            {product.trending && (
              <Badge className="bg-gradient-to-r from-primary to-accent text-primary-foreground border-0 gap-1">
                <Sparkles className="w-3 h-3" />
                Trending
              </Badge>
            )}
            {product.bestSeller && (
              <Badge variant="secondary" className="bg-yellow-500/90 text-black border-0">
                Best Seller
              </Badge>
            )}
            {product.newArrival && (
              <Badge variant="outline" className="bg-background/80 backdrop-blur-sm">
                New
              </Badge>
            )}
            {discount > 0 && (
              <Badge className="bg-destructive text-destructive-foreground border-0">
                -{discount}%
              </Badge>
            )}
          </div>

          {/* Wishlist Button */}
          <Button
            variant="ghost"
            size="icon"
            className={cn(
              'absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-background/80 backdrop-blur-sm',
              'opacity-0 group-hover:opacity-100 transition-opacity',
              isWishlisted && 'opacity-100'
            )}
            onClick={handleToggleWishlist}
          >
            <Heart 
              className={cn(
                'w-4 h-4 transition-colors',
                isWishlisted ? 'fill-destructive text-destructive' : 'text-muted-foreground'
              )} 
            />
          </Button>

          {/* Image Container */}
          <div className="relative aspect-square overflow-hidden bg-gradient-to-br from-muted/30 to-muted/50">
            {/* Placeholder/Loading */}
            {!imageLoaded && (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-16 h-16 rounded-full bg-muted/50 animate-pulse" />
              </div>
            )}
            
            {/* Product Image - Using a gradient placeholder since we don't have real images */}
            <div 
              className={cn(
                'absolute inset-0 bg-gradient-to-br transition-transform duration-500 flex items-center justify-center',
                'from-primary/10 via-accent/5 to-primary/10',
                isHovered ? 'scale-110' : 'scale-100'
              )}
              onLoad={() => setImageLoaded(true)}
            >
              <div className="text-4xl font-bold text-primary/20 select-none">
                {product.name.charAt(0)}
              </div>
            </div>

            {/* Quick View Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: isHovered ? 1 : 0 }}
              className="absolute inset-0 bg-background/60 backdrop-blur-sm flex items-center justify-center"
            >
              <Button variant="secondary" size="sm" className="gap-2">
                <Eye className="w-4 h-4" />
                Quick View
              </Button>
            </motion.div>
          </div>

          {/* Content */}
          <div className="p-4">
            {/* Category */}
            <p className="text-xs text-muted-foreground mb-1 capitalize">
              {product.category} / {product.subcategory}
            </p>

            {/* Name */}
            <h3 className="font-semibold text-sm line-clamp-2 mb-2 group-hover:text-primary transition-colors">
              {product.name}
            </h3>

            {/* Rating */}
            <div className="flex items-center gap-1.5 mb-3">
              <div className="flex items-center gap-0.5">
                <Star className="w-3.5 h-3.5 fill-yellow-500 text-yellow-500" />
                <span className="text-sm font-medium">{product.rating}</span>
              </div>
              <span className="text-xs text-muted-foreground">
                ({product.reviewCount} reviews)
              </span>
            </div>

            {/* Price & Add to Cart */}
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-baseline gap-2">
                <span className="text-lg font-bold">₹{product.price}</span>
                {product.originalPrice && (
                  <span className="text-sm text-muted-foreground line-through">
                    ₹{product.originalPrice}
                  </span>
                )}
              </div>
              
              <Button 
                size="sm" 
                className="h-8 gap-1.5 rounded-full"
                onClick={handleAddToCart}
              >
                <ShoppingCart className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Add</span>
              </Button>
            </div>

            {/* Stock Status */}
            {product.stock < 20 && (
              <p className="text-xs text-destructive mt-2">
                Only {product.stock} left in stock!
              </p>
            )}
          </div>
        </Card>
      </Link>
    </motion.div>
  )
}
