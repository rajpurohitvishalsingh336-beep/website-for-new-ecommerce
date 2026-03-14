'use client'

import { use, useState, useEffect } from 'react'
import { motion } from 'motion/react'
import { 
  ChevronRight, Star, Heart, ShoppingCart, Minus, Plus, 
  Truck, Shield, RefreshCw, Check, Sparkles 
} from 'lucide-react'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Separator } from '@/components/ui/separator'
import { Header } from '@/components/novacart/header'
import { ProductCard } from '@/components/novacart/product-card'
import { AIChatbot } from '@/components/novacart/ai-chatbot'
import { getProductById, getRelatedProducts, categories } from '@/lib/data/products'
import { addToCart, toggleWishlist, isInWishlist, addRecentView, updateFavoriteCategories, getPreferences } from '@/lib/store'
import { toast } from 'sonner'
import { cn } from '@/lib/utils'

interface ProductPageProps {
  params: Promise<{ id: string }>
}

export default function ProductPage({ params }: ProductPageProps) {
  const { id } = use(params)
  const product = getProductById(id)
  
  if (!product) {
    notFound()
  }

  const [quantity, setQuantity] = useState(1)
  const [isWishlisted, setIsWishlisted] = useState(false)
  const [addedToCart, setAddedToCart] = useState(false)

  const relatedProducts = getRelatedProducts(id)
  const category = categories.find(c => c.id === product.category)

  useEffect(() => {
    setIsWishlisted(isInWishlist(id))
    addRecentView(id)
    
    // Update favorite categories based on views
    const prefs = getPreferences()
    const favCats = [...prefs.favoriteCategories]
    if (!favCats.includes(product.category)) {
      favCats.unshift(product.category)
      updateFavoriteCategories(favCats.slice(0, 5))
    }
  }, [id, product.category])

  const handleAddToCart = () => {
    addToCart(product, quantity)
    setAddedToCart(true)
    toast.success(`${product.name} added to cart!`, {
      description: `₹${product.price} × ${quantity}`,
      action: {
        label: 'View Cart',
        onClick: () => window.location.href = '/cart'
      }
    })
    setTimeout(() => setAddedToCart(false), 2000)
  }

  const handleToggleWishlist = () => {
    const newState = toggleWishlist(id)
    setIsWishlisted(newState)
    toast.success(newState ? 'Added to wishlist' : 'Removed from wishlist')
  }

  const discount = product.originalPrice 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container mx-auto px-4 pt-32 pb-16">
        {/* Breadcrumb */}
        <motion.nav
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-2 text-sm text-muted-foreground mb-6 flex-wrap"
        >
          <Link href="/" className="hover:text-primary transition-colors">Home</Link>
          <ChevronRight className="w-4 h-4" />
          <Link href="/shop" className="hover:text-primary transition-colors">Shop</Link>
          <ChevronRight className="w-4 h-4" />
          {category && (
            <>
              <Link href={`/category/${category.id}`} className="hover:text-primary transition-colors">
                {category.name}
              </Link>
              <ChevronRight className="w-4 h-4" />
            </>
          )}
          <span className="text-foreground truncate">{product.name}</span>
        </motion.nav>

        {/* Product Details */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Product Image */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="relative"
          >
            <div className="aspect-square rounded-2xl overflow-hidden bg-gradient-to-br from-muted/30 to-muted/50 flex items-center justify-center">
              <div className="text-8xl font-bold text-primary/20 select-none">
                {product.name.charAt(0)}
              </div>
            </div>
            
            {/* Badges */}
            <div className="absolute top-4 left-4 flex flex-col gap-2">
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
              {discount > 0 && (
                <Badge className="bg-destructive text-destructive-foreground border-0">
                  -{discount}% OFF
                </Badge>
              )}
            </div>
          </motion.div>

          {/* Product Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <div>
              <p className="text-sm text-muted-foreground mb-2 capitalize">
                {product.category} / {product.subcategory}
              </p>
              <h1 className="text-3xl font-bold mb-4">{product.name}</h1>
              
              {/* Rating */}
              <div className="flex items-center gap-3 mb-4">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={cn(
                        'w-5 h-5',
                        i < Math.floor(product.rating)
                          ? 'fill-yellow-500 text-yellow-500'
                          : 'text-muted'
                      )}
                    />
                  ))}
                </div>
                <span className="font-medium">{product.rating}</span>
                <span className="text-muted-foreground">
                  ({product.reviewCount} reviews)
                </span>
              </div>

              <p className="text-muted-foreground">{product.description}</p>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-3">
              <span className="text-4xl font-bold">₹{product.price}</span>
              {product.originalPrice && (
                <>
                  <span className="text-xl text-muted-foreground line-through">
                    ₹{product.originalPrice}
                  </span>
                  <Badge variant="secondary" className="text-green-600 dark:text-green-400">
                    Save ₹{product.originalPrice - product.price}
                  </Badge>
                </>
              )}
            </div>

            {/* Stock Status */}
            <div className="flex items-center gap-2">
              {product.stock > 20 ? (
                <Badge variant="outline" className="text-green-600 border-green-600/50 gap-1">
                  <Check className="w-3 h-3" />
                  In Stock
                </Badge>
              ) : product.stock > 0 ? (
                <Badge variant="outline" className="text-orange-600 border-orange-600/50">
                  Only {product.stock} left!
                </Badge>
              ) : (
                <Badge variant="outline" className="text-red-600 border-red-600/50">
                  Out of Stock
                </Badge>
              )}
            </div>

            <Separator />

            {/* Quantity & Add to Cart */}
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex items-center border rounded-lg">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  disabled={quantity <= 1}
                >
                  <Minus className="w-4 h-4" />
                </Button>
                <span className="w-12 text-center font-medium">{quantity}</span>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                  disabled={quantity >= product.stock}
                >
                  <Plus className="w-4 h-4" />
                </Button>
              </div>

              <Button 
                size="lg" 
                className="flex-1 gap-2"
                onClick={handleAddToCart}
                disabled={product.stock === 0}
              >
                {addedToCart ? (
                  <>
                    <Check className="w-5 h-5" />
                    Added to Cart
                  </>
                ) : (
                  <>
                    <ShoppingCart className="w-5 h-5" />
                    Add to Cart
                  </>
                )}
              </Button>

              <Button 
                size="lg" 
                variant="outline"
                onClick={handleToggleWishlist}
                className="gap-2"
              >
                <Heart 
                  className={cn(
                    'w-5 h-5',
                    isWishlisted && 'fill-destructive text-destructive'
                  )} 
                />
                <span className="hidden sm:inline">
                  {isWishlisted ? 'Saved' : 'Save'}
                </span>
              </Button>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-4 pt-4">
              <div className="text-center p-4 rounded-lg bg-muted/50">
                <Truck className="w-6 h-6 mx-auto mb-2 text-primary" />
                <p className="text-xs font-medium">Free Delivery</p>
                <p className="text-xs text-muted-foreground">On orders ₹499+</p>
              </div>
              <div className="text-center p-4 rounded-lg bg-muted/50">
                <Shield className="w-6 h-6 mx-auto mb-2 text-primary" />
                <p className="text-xs font-medium">Secure Payment</p>
                <p className="text-xs text-muted-foreground">100% Protected</p>
              </div>
              <div className="text-center p-4 rounded-lg bg-muted/50">
                <RefreshCw className="w-6 h-6 mx-auto mb-2 text-primary" />
                <p className="text-xs font-medium">Easy Returns</p>
                <p className="text-xs text-muted-foreground">7-day policy</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Product Details Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <Tabs defaultValue="features" className="w-full">
            <TabsList className="w-full justify-start mb-6 bg-transparent border-b rounded-none h-auto p-0 gap-8">
              <TabsTrigger 
                value="features"
                className="data-[state=active]:border-primary data-[state=active]:shadow-none border-b-2 border-transparent rounded-none px-0 pb-3"
              >
                Features
              </TabsTrigger>
              <TabsTrigger 
                value="specifications"
                className="data-[state=active]:border-primary data-[state=active]:shadow-none border-b-2 border-transparent rounded-none px-0 pb-3"
              >
                Specifications
              </TabsTrigger>
              <TabsTrigger 
                value="reviews"
                className="data-[state=active]:border-primary data-[state=active]:shadow-none border-b-2 border-transparent rounded-none px-0 pb-3"
              >
                Reviews ({product.reviewCount})
              </TabsTrigger>
            </TabsList>

            <TabsContent value="features" className="mt-0">
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {product.features.map((feature, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-green-500 flex-shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </TabsContent>

            <TabsContent value="specifications" className="mt-0">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {Object.entries(product.specifications).map(([key, value]) => (
                  <div key={key} className="flex justify-between p-3 rounded-lg bg-muted/50">
                    <span className="font-medium">{key}</span>
                    <span className="text-muted-foreground">{value}</span>
                  </div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="reviews" className="mt-0">
              <div className="text-center py-12">
                <p className="text-muted-foreground mb-4">
                  Reviews feature coming soon! This product has {product.reviewCount} reviews with an average rating of {product.rating}/5.
                </p>
              </div>
            </TabsContent>
          </Tabs>
        </motion.div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-2xl font-bold mb-6">You May Also Like</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((product, index) => (
                <ProductCard key={product.id} product={product} index={index} />
              ))}
            </div>
          </motion.section>
        )}
      </main>

      <AIChatbot />
    </div>
  )
}
