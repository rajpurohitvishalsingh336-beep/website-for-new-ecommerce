'use client'

import { useState, useEffect } from 'react'
import { motion } from 'motion/react'
import { 
  ChevronLeft, Truck, Zap, CreditCard, Banknote, 
  Check, Loader2, MessageCircle, Sparkles, ShoppingBag
} from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Separator } from '@/components/ui/separator'
import { Header } from '@/components/novacart/header'
import { 
  getCart, getCartTotal, clearCart, createOrder, openWhatsApp, CartItem 
} from '@/lib/store'
import { toast } from 'sonner'
import { cn } from '@/lib/utils'

export default function CheckoutPage() {
  const router = useRouter()
  const [cartItems, setCartItems] = useState<CartItem[]>([])
  const [subtotal, setSubtotal] = useState(0)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [orderPlaced, setOrderPlaced] = useState(false)

  // Form state
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    deliveryType: 'standard' as 'standard' | 'express',
    paymentMethod: 'cod' as 'cod' | 'online'
  })

  const [errors, setErrors] = useState<Record<string, string>>({})

  useEffect(() => {
    const items = getCart()
    if (items.length === 0 && !orderPlaced) {
      router.push('/cart')
      return
    }
    setCartItems(items)
    setSubtotal(getCartTotal())
  }, [router, orderPlaced])

  const deliveryFee = formData.deliveryType === 'express' ? 49 : (subtotal >= 499 ? 0 : 49)
  const total = subtotal + deliveryFee

  const validate = () => {
    const newErrors: Record<string, string> = {}
    
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required'
    }
    
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required'
    } else if (!/^[0-9]{10}$/.test(formData.phone.replace(/\s/g, ''))) {
      newErrors.phone = 'Enter a valid 10-digit phone number'
    }
    
    if (!formData.address.trim()) {
      newErrors.address = 'Address is required'
    } else if (formData.address.trim().length < 20) {
      newErrors.address = 'Please enter a complete address'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!validate()) {
      toast.error('Please fill all required fields correctly')
      return
    }

    setIsSubmitting(true)

    // Simulate processing
    await new Promise(resolve => setTimeout(resolve, 1500))

    // Create order
    const order = createOrder({
      items: cartItems,
      customerName: formData.name,
      phone: formData.phone,
      address: formData.address,
      deliveryType: formData.deliveryType,
      paymentMethod: formData.paymentMethod,
      total
    })

    // Clear cart
    clearCart()
    setOrderPlaced(true)
    setIsSubmitting(false)

    toast.success('Order placed successfully!', {
      description: `Order ID: ${order.id}`
    })

    // Open WhatsApp
    setTimeout(() => {
      openWhatsApp(order)
    }, 1000)
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }))
    }
  }

  if (orderPlaced) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="container mx-auto px-4 pt-32 pb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-lg mx-auto text-center"
          >
            <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-green-500/10 flex items-center justify-center">
              <Check className="w-12 h-12 text-green-500" />
            </div>
            <h1 className="text-3xl font-bold mb-4">Order Placed Successfully!</h1>
            <p className="text-muted-foreground mb-8">
              Your order has been confirmed. We are opening WhatsApp to send your order details.
            </p>
            
            <div className="space-y-4">
              <Link href="/orders">
                <Button className="w-full gap-2">
                  View My Orders
                </Button>
              </Link>
              <Link href="/shop">
                <Button variant="outline" className="w-full gap-2">
                  <ShoppingBag className="w-4 h-4" />
                  Continue Shopping
                </Button>
              </Link>
            </div>
          </motion.div>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container mx-auto px-4 pt-32 pb-16">
        {/* Back Button */}
        <Link href="/cart">
          <Button variant="ghost" className="mb-6 gap-2">
            <ChevronLeft className="w-4 h-4" />
            Back to Cart
          </Button>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Checkout Form */}
          <div className="lg:col-span-2">
            <motion.form
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              onSubmit={handleSubmit}
              className="space-y-8"
            >
              {/* Customer Information */}
              <Card className="p-6">
                <h2 className="text-xl font-bold mb-6">Customer Information</h2>
                
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="name">Full Name *</Label>
                    <Input
                      id="name"
                      placeholder="Enter your full name"
                      value={formData.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                      className={cn(errors.name && 'border-destructive')}
                    />
                    {errors.name && (
                      <p className="text-sm text-destructive mt-1">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="phone">Phone Number *</Label>
                    <Input
                      id="phone"
                      placeholder="10-digit mobile number"
                      value={formData.phone}
                      onChange={(e) => handleInputChange('phone', e.target.value)}
                      className={cn(errors.phone && 'border-destructive')}
                    />
                    {errors.phone && (
                      <p className="text-sm text-destructive mt-1">{errors.phone}</p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="address">Delivery Address *</Label>
                    <Textarea
                      id="address"
                      placeholder="Enter your complete address including landmark, city, and pincode"
                      rows={3}
                      value={formData.address}
                      onChange={(e) => handleInputChange('address', e.target.value)}
                      className={cn(errors.address && 'border-destructive')}
                    />
                    {errors.address && (
                      <p className="text-sm text-destructive mt-1">{errors.address}</p>
                    )}
                  </div>
                </div>
              </Card>

              {/* Delivery Options */}
              <Card className="p-6">
                <h2 className="text-xl font-bold mb-6">Delivery Options</h2>
                
                <RadioGroup
                  value={formData.deliveryType}
                  onValueChange={(value) => handleInputChange('deliveryType', value)}
                  className="space-y-3"
                >
                  <Label
                    htmlFor="standard"
                    className={cn(
                      'flex items-center gap-4 p-4 rounded-lg border cursor-pointer transition-colors',
                      formData.deliveryType === 'standard' 
                        ? 'border-primary bg-primary/5' 
                        : 'hover:bg-muted/50'
                    )}
                  >
                    <RadioGroupItem value="standard" id="standard" />
                    <Truck className="w-5 h-5 text-muted-foreground" />
                    <div className="flex-1">
                      <p className="font-medium">Standard Delivery</p>
                      <p className="text-sm text-muted-foreground">3-5 business days</p>
                    </div>
                    <span className={cn(
                      'font-medium',
                      subtotal >= 499 && 'text-green-600'
                    )}>
                      {subtotal >= 499 ? 'FREE' : '₹49'}
                    </span>
                  </Label>

                  <Label
                    htmlFor="express"
                    className={cn(
                      'flex items-center gap-4 p-4 rounded-lg border cursor-pointer transition-colors',
                      formData.deliveryType === 'express' 
                        ? 'border-primary bg-primary/5' 
                        : 'hover:bg-muted/50'
                    )}
                  >
                    <RadioGroupItem value="express" id="express" />
                    <Zap className="w-5 h-5 text-yellow-500" />
                    <div className="flex-1">
                      <p className="font-medium">Express Delivery</p>
                      <p className="text-sm text-muted-foreground">1-2 business days</p>
                    </div>
                    <span className="font-medium">₹49</span>
                  </Label>
                </RadioGroup>
              </Card>

              {/* Payment Method */}
              <Card className="p-6">
                <h2 className="text-xl font-bold mb-6">Payment Method</h2>
                
                <RadioGroup
                  value={formData.paymentMethod}
                  onValueChange={(value) => handleInputChange('paymentMethod', value)}
                  className="space-y-3"
                >
                  <Label
                    htmlFor="cod"
                    className={cn(
                      'flex items-center gap-4 p-4 rounded-lg border cursor-pointer transition-colors',
                      formData.paymentMethod === 'cod' 
                        ? 'border-primary bg-primary/5' 
                        : 'hover:bg-muted/50'
                    )}
                  >
                    <RadioGroupItem value="cod" id="cod" />
                    <Banknote className="w-5 h-5 text-green-600" />
                    <div className="flex-1">
                      <p className="font-medium">Cash on Delivery</p>
                      <p className="text-sm text-muted-foreground">Pay when you receive</p>
                    </div>
                  </Label>

                  <Label
                    htmlFor="online"
                    className={cn(
                      'flex items-center gap-4 p-4 rounded-lg border cursor-pointer transition-colors',
                      formData.paymentMethod === 'online' 
                        ? 'border-primary bg-primary/5' 
                        : 'hover:bg-muted/50'
                    )}
                  >
                    <RadioGroupItem value="online" id="online" />
                    <CreditCard className="w-5 h-5 text-blue-500" />
                    <div className="flex-1">
                      <p className="font-medium">Online Payment</p>
                      <p className="text-sm text-muted-foreground">UPI, Cards, Net Banking</p>
                    </div>
                  </Label>
                </RadioGroup>
              </Card>

              {/* Submit Button - Mobile */}
              <div className="lg:hidden">
                <Button 
                  type="submit" 
                  className="w-full gap-2" 
                  size="lg"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Processing...
                    </>
                  ) : (
                    <>
                      <MessageCircle className="w-5 h-5" />
                      Place Order via WhatsApp
                    </>
                  )}
                </Button>
              </div>
            </motion.form>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <Card className="p-6 sticky top-28">
                <h2 className="text-xl font-bold mb-4">Order Summary</h2>
                
                {/* Items */}
                <div className="space-y-3 mb-4 max-h-48 overflow-y-auto">
                  {cartItems.map((item) => (
                    <div key={item.product.id} className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-lg bg-muted flex items-center justify-center flex-shrink-0">
                        <span className="text-sm font-bold text-muted-foreground">
                          {item.product.name.charAt(0)}
                        </span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate">{item.product.name}</p>
                        <p className="text-xs text-muted-foreground">Qty: {item.quantity}</p>
                      </div>
                      <span className="text-sm font-medium">
                        ₹{item.product.price * item.quantity}
                      </span>
                    </div>
                  ))}
                </div>

                <Separator className="my-4" />

                {/* Totals */}
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span>₹{subtotal}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Delivery</span>
                    <span className={cn(deliveryFee === 0 && 'text-green-600')}>
                      {deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}
                    </span>
                  </div>
                </div>

                <Separator className="my-4" />

                <div className="flex justify-between text-lg font-bold mb-6">
                  <span>Total</span>
                  <span>₹{total}</span>
                </div>

                {/* Submit Button - Desktop */}
                <Button 
                  type="submit"
                  form="checkout-form"
                  className="w-full gap-2 hidden lg:flex" 
                  size="lg"
                  disabled={isSubmitting}
                  onClick={handleSubmit}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Processing...
                    </>
                  ) : (
                    <>
                      <MessageCircle className="w-5 h-5" />
                      Place Order via WhatsApp
                    </>
                  )}
                </Button>

                <div className="mt-4 p-3 rounded-lg bg-green-500/10 flex items-center gap-3">
                  <Sparkles className="w-5 h-5 text-green-600 flex-shrink-0" />
                  <p className="text-xs text-muted-foreground">
                    Your order will be sent via WhatsApp for instant confirmation
                  </p>
                </div>
              </Card>
            </motion.div>
          </div>
        </div>
      </main>
    </div>
  )
}
