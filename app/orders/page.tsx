'use client'

import { useState, useEffect } from 'react'
import { motion } from 'motion/react'
import { Package, ChevronRight, Clock, Truck, CheckCircle, ShoppingBag } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Header } from '@/components/novacart/header'
import { AIChatbot } from '@/components/novacart/ai-chatbot'
import { getOrders, Order } from '@/lib/store'
import { cn } from '@/lib/utils'

const statusConfig: Record<Order['status'], { label: string; icon: typeof Clock; color: string }> = {
  pending: { label: 'Pending', icon: Clock, color: 'text-yellow-500 bg-yellow-500/10' },
  confirmed: { label: 'Confirmed', icon: Package, color: 'text-blue-500 bg-blue-500/10' },
  shipped: { label: 'Shipped', icon: Truck, color: 'text-purple-500 bg-purple-500/10' },
  delivered: { label: 'Delivered', icon: CheckCircle, color: 'text-green-500 bg-green-500/10' }
}

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([])

  useEffect(() => {
    setOrders(getOrders())
  }, [])

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container mx-auto px-4 pt-32 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold mb-2">My Orders</h1>
          <p className="text-muted-foreground">
            Track and manage your orders
          </p>
        </motion.div>

        {orders.length > 0 ? (
          <div className="space-y-4">
            {orders.map((order, index) => {
              const StatusIcon = statusConfig[order.status].icon
              return (
                <motion.div
                  key={order.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Card className="p-6">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                      <div>
                        <div className="flex items-center gap-3 mb-1">
                          <h3 className="font-semibold">Order #{order.id}</h3>
                          <Badge 
                            variant="secondary" 
                            className={cn('gap-1', statusConfig[order.status].color)}
                          >
                            <StatusIcon className="w-3 h-3" />
                            {statusConfig[order.status].label}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {formatDate(order.createdAt)}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold">₹{order.total}</p>
                        <p className="text-sm text-muted-foreground">
                          {order.items.reduce((sum, item) => sum + item.quantity, 0)} item(s)
                        </p>
                      </div>
                    </div>

                    {/* Order Items Preview */}
                    <div className="flex gap-2 mb-4 overflow-x-auto pb-2">
                      {order.items.slice(0, 4).map((item) => (
                        <div
                          key={item.product.id}
                          className="w-14 h-14 rounded-lg bg-muted flex items-center justify-center flex-shrink-0"
                        >
                          <span className="text-lg font-bold text-muted-foreground">
                            {item.product.name.charAt(0)}
                          </span>
                        </div>
                      ))}
                      {order.items.length > 4 && (
                        <div className="w-14 h-14 rounded-lg bg-muted flex items-center justify-center flex-shrink-0">
                          <span className="text-sm font-medium text-muted-foreground">
                            +{order.items.length - 4}
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Delivery Info */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-4 border-t">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Truck className="w-4 h-4" />
                        <span>
                          {order.deliveryType === 'express' ? 'Express' : 'Standard'} Delivery to {order.address.slice(0, 30)}...
                        </span>
                      </div>
                      <Button variant="ghost" size="sm" className="gap-1">
                        View Details
                        <ChevronRight className="w-4 h-4" />
                      </Button>
                    </div>
                  </Card>
                </motion.div>
              )
            })}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-16"
          >
            <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-muted flex items-center justify-center">
              <Package className="w-10 h-10 text-muted-foreground" />
            </div>
            <h2 className="text-2xl font-bold mb-2">No orders yet</h2>
            <p className="text-muted-foreground mb-8">
              Start shopping to see your orders here
            </p>
            <Link href="/shop">
              <Button size="lg" className="gap-2">
                <ShoppingBag className="w-5 h-5" />
                Start Shopping
              </Button>
            </Link>
          </motion.div>
        )}
      </main>

      <AIChatbot />
    </div>
  )
}
