'use client'

import { Product } from './data/products'

// Cart Types
export interface CartItem {
  product: Product
  quantity: number
}

export interface UserPreferences {
  recentViews: string[]
  searchHistory: string[]
  favoriteCategories: string[]
}

export interface Order {
  id: string
  items: CartItem[]
  customerName: string
  phone: string
  address: string
  deliveryType: 'standard' | 'express'
  paymentMethod: 'cod' | 'online'
  total: number
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered'
  createdAt: string
}

// Storage Keys
const CART_KEY = 'novacart_cart'
const WISHLIST_KEY = 'novacart_wishlist'
const PREFERENCES_KEY = 'novacart_preferences'
const ORDERS_KEY = 'novacart_orders'
const PRODUCTS_KEY = 'novacart_products'

// Helper to safely access localStorage
function getStorage<T>(key: string, defaultValue: T): T {
  if (typeof window === 'undefined') return defaultValue
  try {
    const item = localStorage.getItem(key)
    return item ? JSON.parse(item) : defaultValue
  } catch {
    return defaultValue
  }
}

function setStorage<T>(key: string, value: T): void {
  if (typeof window === 'undefined') return
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    console.error('Failed to save to localStorage')
  }
}

// Cart Functions
export function getCart(): CartItem[] {
  return getStorage<CartItem[]>(CART_KEY, [])
}

export function addToCart(product: Product, quantity: number = 1): CartItem[] {
  const cart = getCart()
  const existingIndex = cart.findIndex(item => item.product.id === product.id)
  
  if (existingIndex >= 0) {
    cart[existingIndex].quantity += quantity
  } else {
    cart.push({ product, quantity })
  }
  
  setStorage(CART_KEY, cart)
  window.dispatchEvent(new CustomEvent('cart-updated'))
  return cart
}

export function removeFromCart(productId: string): CartItem[] {
  const cart = getCart().filter(item => item.product.id !== productId)
  setStorage(CART_KEY, cart)
  window.dispatchEvent(new CustomEvent('cart-updated'))
  return cart
}

export function updateCartQuantity(productId: string, quantity: number): CartItem[] {
  const cart = getCart()
  const item = cart.find(item => item.product.id === productId)
  if (item) {
    item.quantity = Math.max(1, quantity)
  }
  setStorage(CART_KEY, cart)
  window.dispatchEvent(new CustomEvent('cart-updated'))
  return cart
}

export function clearCart(): void {
  setStorage(CART_KEY, [])
  window.dispatchEvent(new CustomEvent('cart-updated'))
}

export function getCartTotal(): number {
  return getCart().reduce((total, item) => total + (item.product.price * item.quantity), 0)
}

export function getCartCount(): number {
  return getCart().reduce((count, item) => count + item.quantity, 0)
}

// Wishlist Functions
export function getWishlist(): string[] {
  return getStorage<string[]>(WISHLIST_KEY, [])
}

export function addToWishlist(productId: string): string[] {
  const wishlist = getWishlist()
  if (!wishlist.includes(productId)) {
    wishlist.push(productId)
    setStorage(WISHLIST_KEY, wishlist)
    window.dispatchEvent(new CustomEvent('wishlist-updated'))
  }
  return wishlist
}

export function removeFromWishlist(productId: string): string[] {
  const wishlist = getWishlist().filter(id => id !== productId)
  setStorage(WISHLIST_KEY, wishlist)
  window.dispatchEvent(new CustomEvent('wishlist-updated'))
  return wishlist
}

export function isInWishlist(productId: string): boolean {
  return getWishlist().includes(productId)
}

export function toggleWishlist(productId: string): boolean {
  if (isInWishlist(productId)) {
    removeFromWishlist(productId)
    return false
  } else {
    addToWishlist(productId)
    return true
  }
}

// User Preferences
export function getPreferences(): UserPreferences {
  return getStorage<UserPreferences>(PREFERENCES_KEY, {
    recentViews: [],
    searchHistory: [],
    favoriteCategories: []
  })
}

export function addRecentView(productId: string): void {
  const prefs = getPreferences()
  prefs.recentViews = [productId, ...prefs.recentViews.filter(id => id !== productId)].slice(0, 10)
  setStorage(PREFERENCES_KEY, prefs)
}

export function addSearchHistory(query: string): void {
  const prefs = getPreferences()
  prefs.searchHistory = [query, ...prefs.searchHistory.filter(q => q !== query)].slice(0, 20)
  setStorage(PREFERENCES_KEY, prefs)
}

export function updateFavoriteCategories(categories: string[]): void {
  const prefs = getPreferences()
  prefs.favoriteCategories = categories.slice(0, 5)
  setStorage(PREFERENCES_KEY, prefs)
}

// Orders
export function getOrders(): Order[] {
  return getStorage<Order[]>(ORDERS_KEY, [])
}

export function createOrder(orderData: Omit<Order, 'id' | 'status' | 'createdAt'>): Order {
  const orders = getOrders()
  const order: Order = {
    ...orderData,
    id: `NC${Date.now().toString(36).toUpperCase()}`,
    status: 'pending',
    createdAt: new Date().toISOString()
  }
  orders.unshift(order)
  setStorage(ORDERS_KEY, orders)
  return order
}

export function updateOrderStatus(orderId: string, status: Order['status']): void {
  const orders = getOrders()
  const order = orders.find(o => o.id === orderId)
  if (order) {
    order.status = status
    setStorage(ORDERS_KEY, orders)
  }
}

// Admin - Custom Products
export function getCustomProducts(): Product[] {
  return getStorage<Product[]>(PRODUCTS_KEY, [])
}

export function addCustomProduct(product: Product): void {
  const products = getCustomProducts()
  products.push(product)
  setStorage(PRODUCTS_KEY, products)
}

export function updateCustomProduct(productId: string, updates: Partial<Product>): void {
  const products = getCustomProducts()
  const index = products.findIndex(p => p.id === productId)
  if (index >= 0) {
    products[index] = { ...products[index], ...updates }
    setStorage(PRODUCTS_KEY, products)
  }
}

export function deleteCustomProduct(productId: string): void {
  const products = getCustomProducts().filter(p => p.id !== productId)
  setStorage(PRODUCTS_KEY, products)
}

// Generate WhatsApp Message
export function generateWhatsAppMessage(order: Order): string {
  const productLines = order.items
    .map(item => `${item.product.name} x${item.quantity} - ₹${item.product.price * item.quantity}`)
    .join('\n')
  
  return `🛒 *NovaCart AI Order*

*Order ID:* ${order.id}
*Name:* ${order.customerName}
*Phone:* ${order.phone}
*Address:* ${order.address}

*Products:*
${productLines}

*Delivery:* ${order.deliveryType === 'express' ? 'Express (₹49)' : 'Standard (Free)'}
*Payment:* ${order.paymentMethod === 'cod' ? 'Cash on Delivery' : 'Online Payment'}

*Total: ₹${order.total}*

Thank you for shopping with NovaCart AI! 🚀`
}

export function openWhatsApp(order: Order): void {
  const message = encodeURIComponent(generateWhatsAppMessage(order))
  const phone = '9014472804'
  window.open(`https://wa.me/${phone}?text=${message}`, '_blank')
}
