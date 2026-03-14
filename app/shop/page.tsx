'use client'

import { useState, useEffect, useMemo } from 'react'
import { useSearchParams } from 'next/navigation'
import { motion } from 'motion/react'
import { 
  Search, SlidersHorizontal, X, ChevronDown, 
  Grid3X3, LayoutList, Sparkles 
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'
import { Slider } from '@/components/ui/slider'
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible'
import { Header } from '@/components/novacart/header'
import { ProductCard } from '@/components/novacart/product-card'
import { AIChatbot } from '@/components/novacart/ai-chatbot'
import { products, categories, searchProducts } from '@/lib/data/products'
import { addSearchHistory } from '@/lib/store'
import { cn } from '@/lib/utils'

type SortOption = 'featured' | 'price-low' | 'price-high' | 'rating' | 'newest'

export default function ShopPage() {
  const searchParams = useSearchParams()
  const initialFilter = searchParams.get('filter')
  const initialSearch = searchParams.get('q')

  const [searchQuery, setSearchQuery] = useState(initialSearch || '')
  const [selectedCategories, setSelectedCategories] = useState<string[]>([])
  const [priceRange, setPriceRange] = useState([0, 2000])
  const [sortBy, setSortBy] = useState<SortOption>('featured')
  const [showFilters, setShowFilters] = useState(false)
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
'use client'

import { Suspense, useState, useEffect, useMemo } from 'react'
import { useSearchParams } from 'next/navigation'
import { motion } from 'motion/react'
import { 
  Search, SlidersHorizontal, X, ChevronDown, 
  Grid3X3, LayoutList, Sparkles 
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'
import { Slider } from '@/components/ui/slider'
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible'
import { Header } from '@/components/novacart/header'
import { ProductCard } from '@/components/novacart/product-card'
import { AIChatbot } from '@/components/novacart/ai-chatbot'
import { products, categories, searchProducts } from '@/lib/data/products'
import { addSearchHistory } from '@/lib/store'
import { cn } from '@/lib/utils'

type SortOption = 'featured' | 'price-low' | 'price-high' | 'rating' | 'newest'

/* ---------- Suspense Wrapper ---------- */

export default function ShopPageWrapper() {
  return (
    <Suspense fallback={<div className="p-10 text-center">Loading shop...</div>}>
      <ShopPage />
    </Suspense>
  )
}

/* ---------- Original Component ---------- */

function ShopPage() {
  const searchParams = useSearchParams()
  const initialFilter = searchParams.get('filter')
  const initialSearch = searchParams.get('q')

  const [searchQuery, setSearchQuery] = useState(initialSearch || '')
  const [selectedCategories, setSelectedCategories] = useState<string[]>([])
  const [priceRange, setPriceRange] = useState([0, 2000])
  const [sortBy, setSortBy] = useState<SortOption>('featured')
  const [showFilters, setShowFilters] = useState(false)
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')

  useEffect(() => {
    if (initialSearch) {
      addSearchHistory(initialSearch)
    }
  }, [initialFilter, initialSearch])

  const filteredProducts = useMemo(() => {
    let result = [...products]

    if (searchQuery) {
      result = searchProducts(searchQuery)
    }

    if (initialFilter === 'trending') {
      result = result.filter(p => p.trending)
    } else if (initialFilter === 'bestseller') {
      result = result.filter(p => p.bestSeller)
    } else if (initialFilter === 'new') {
      result = result.filter(p => p.newArrival)
    }

    if (selectedCategories.length > 0) {
      result = result.filter(p => selectedCategories.includes(p.category))
    }

    result = result.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1])

    switch (sortBy) {
      case 'price-low':
        result.sort((a, b) => a.price - b.price)
        break
      case 'price-high':
        result.sort((a, b) => b.price - a.price)
        break
      case 'rating':
        result.sort((a, b) => b.rating - a.rating)
        break
      case 'newest':
        result = result.filter(p => p.newArrival).concat(result.filter(p => !p.newArrival))
        break
      default:
        result.sort((a, b) => {
          if (a.trending && !b.trending) return -1
          if (!a.trending && b.trending) return 1
          if (a.bestSeller && !b.bestSeller) return -1
          if (!a.bestSeller && b.bestSeller) return 1
          return 0
        })
    }

    return result
  }, [searchQuery, selectedCategories, priceRange, sortBy, initialFilter])

  const handleSearch = (query: string) => {
    setSearchQuery(query)
    if (query) addSearchHistory(query)
  }

  const toggleCategory = (categoryId: string) => {
    setSelectedCategories(prev =>
      prev.includes(categoryId)
        ? prev.filter(c => c !== categoryId)
        : [...prev, categoryId]
    )
  }

  const clearFilters = () => {
    setSearchQuery('')
    setSelectedCategories([])
    setPriceRange([0, 2000])
    setSortBy('featured')
  }

  const hasActiveFilters =
    searchQuery ||
    selectedCategories.length > 0 ||
    priceRange[0] > 0 ||
    priceRange[1] < 2000

  const FilterContent = () => (
    <div className="space-y-6">
      <Collapsible defaultOpen>
        <CollapsibleTrigger className="flex items-center justify-between w-full py-2 font-semibold">
          Categories
          <ChevronDown className="w-4 h-4" />
        </CollapsibleTrigger>

        <CollapsibleContent className="pt-3 space-y-2">
          {categories.map((category) => (
            <Label
              key={category.id}
              className="flex items-center gap-3 cursor-pointer py-1.5"
            >
              <Checkbox
                checked={selectedCategories.includes(category.id)}
                onCheckedChange={() => toggleCategory(category.id)}
              />
              <span className="flex-1">{category.name}</span>

              <Badge variant="secondary" className="text-xs">
                {category.productCount}
              </Badge>
            </Label>
          ))}
        </CollapsibleContent>
      </Collapsible>

      <Collapsible defaultOpen>
        <CollapsibleTrigger className="flex items-center justify-between w-full py-2 font-semibold">
          Price Range
          <ChevronDown className="w-4 h-4" />
        </CollapsibleTrigger>

        <CollapsibleContent className="pt-4">
          <Slider
            value={priceRange}
            onValueChange={setPriceRange}
            max={2000}
            step={50}
            className="mb-4"
          />

          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <span>₹{priceRange[0]}</span>
            <span>₹{priceRange[1]}</span>
          </div>
        </CollapsibleContent>
      </Collapsible>

      {hasActiveFilters && (
        <Button variant="outline" className="w-full" onClick={clearFilters}>
          <X className="w-4 h-4 mr-2" />
          Clear All Filters
        </Button>
      )}
    </div>
  )

  return (
    <div className="min-h-screen bg-background">
      <Header onSearch={handleSearch} />

      <main className="container mx-auto px-4 pt-32 pb-16">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold mb-2">
            {initialFilter === 'trending' && 'Trending Products'}
            {initialFilter === 'bestseller' && 'Best Sellers'}
            {initialFilter === 'new' && 'New Arrivals'}
            {!initialFilter && 'All Products'}
          </h1>

          <p className="text-muted-foreground">
            {filteredProducts.length} product
            {filteredProducts.length !== 1 ? 's' : ''} found
            {searchQuery && ` for "${searchQuery}"`}
          </p>
        </motion.div>

        <div className="flex gap-8">

          <aside className="hidden lg:block w-64 flex-shrink-0">
            <div className="sticky top-28">
              <FilterContent />
            </div>
          </aside>

          <div className="flex-1">
            {filteredProducts.length > 0 ? (
              <div
                className={cn(
                  viewMode === 'grid'
                    ? 'grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6'
                    : 'space-y-4'
                )}
              >
                {filteredProducts.map((product, index) => (
                  <ProductCard key={product.id} product={product} index={index} />
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <h3 className="text-xl font-semibold mb-2">
                  No products found
                </h3>
                <Button onClick={clearFilters}>Clear All Filters</Button>
              </div>
            )}
          </div>

        </div>

      </main>

      <AIChatbot />
    </div>
  )
}