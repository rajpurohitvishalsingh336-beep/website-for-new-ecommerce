'use client'

import { use } from 'react'
import { motion } from 'motion/react'
import { ChevronRight } from 'lucide-react'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Header } from '@/components/novacart/header'
import { ProductCard } from '@/components/novacart/product-card'
import { AIChatbot } from '@/components/novacart/ai-chatbot'
import { categories, getProductsByCategory } from '@/lib/data/products'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

interface CategoryPageProps {
  params: Promise<{ id: string }>
}

export default function CategoryPage({ params }: CategoryPageProps) {
  const { id } = use(params)
  const category = categories.find(c => c.id === id)
  
  if (!category) {
    notFound()
  }

  const categoryProducts = getProductsByCategory(id)
  
  // Group products by subcategory
  const productsBySubcategory: Record<string, typeof categoryProducts> = {}
  categoryProducts.forEach(product => {
    if (!productsBySubcategory[product.subcategory]) {
      productsBySubcategory[product.subcategory] = []
    }
    productsBySubcategory[product.subcategory].push(product)
  })

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container mx-auto px-4 pt-32 pb-16">
        {/* Breadcrumb */}
        <motion.nav
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-2 text-sm text-muted-foreground mb-6"
        >
          <Link href="/" className="hover:text-primary transition-colors">Home</Link>
          <ChevronRight className="w-4 h-4" />
          <Link href="/shop" className="hover:text-primary transition-colors">Shop</Link>
          <ChevronRight className="w-4 h-4" />
          <span className="text-foreground">{category.name}</span>
        </motion.nav>

        {/* Category Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10"
        >
          <div className="flex items-center gap-3 mb-2">
            <h1 className="text-3xl font-bold">{category.name}</h1>
            <Badge variant="secondary">{category.productCount} products</Badge>
          </div>
          <p className="text-muted-foreground">
            Browse our collection of {category.name.toLowerCase()} products
          </p>
        </motion.div>

        {/* Subcategory Tabs */}
        <Tabs defaultValue="all" className="mb-8">
          <TabsList className="mb-6 flex-wrap h-auto gap-2 bg-transparent p-0">
            <TabsTrigger 
              value="all" 
              className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-full px-4"
            >
              All ({categoryProducts.length})
            </TabsTrigger>
            {category.subcategories.map((sub) => (
              <TabsTrigger 
                key={sub} 
                value={sub}
                className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-full px-4"
              >
                {sub} ({productsBySubcategory[sub]?.length || 0})
              </TabsTrigger>
            ))}
          </TabsList>

          <TabsContent value="all">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {categoryProducts.map((product, index) => (
                <ProductCard key={product.id} product={product} index={index} />
              ))}
            </div>
          </TabsContent>

          {category.subcategories.map((sub) => (
            <TabsContent key={sub} value={sub}>
              {productsBySubcategory[sub]?.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {productsBySubcategory[sub].map((product, index) => (
                    <ProductCard key={product.id} product={product} index={index} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-16">
                  <p className="text-muted-foreground">No products in this subcategory yet.</p>
                </div>
              )}
            </TabsContent>
          ))}
        </Tabs>
      </main>

      <AIChatbot />
    </div>
  )
}
