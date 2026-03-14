'use client'

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { 
  MessageCircle, X, Send, Sparkles, Bot, User, 
  ShoppingBag, Search, HelpCircle, Loader2 
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { ScrollArea } from '@/components/ui/scroll-area'
import { searchProducts, products, Product, categories } from '@/lib/data/products'
import { addToCart } from '@/lib/store'
import { toast } from 'sonner'
import { cn } from '@/lib/utils'

interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  products?: Product[]
  timestamp: Date
}

const QUICK_ACTIONS = [
  { icon: Search, label: 'Find products', query: 'Help me find a product' },
  { icon: ShoppingBag, label: 'Best sellers', query: 'Show me best sellers' },
  { icon: Sparkles, label: 'Trending', query: 'What is trending?' },
  { icon: HelpCircle, label: 'Help', query: 'How can you help me?' },
]

const AI_RESPONSES: Record<string, (query: string) => { text: string; products?: Product[] }> = {
  greeting: () => ({
    text: "Hello! I'm Nova, your AI shopping assistant. I can help you find products, recommend items based on your needs, and answer questions about our catalog. What are you looking for today?"
  }),
  help: () => ({
    text: "I can help you with:\n\n• Finding specific products\n• Recommending items based on your needs\n• Comparing products\n• Finding deals and best sellers\n• Answering product questions\n\nJust type what you're looking for, like 'cheap notebooks' or 'best pens under 50'!"
  }),
  bestSellers: () => ({
    text: "Here are our top-selling products that customers love:",
    products: products.filter(p => p.bestSeller).slice(0, 4)
  }),
  trending: () => ({
    text: "These products are trending right now:",
    products: products.filter(p => p.trending).slice(0, 4)
  }),
  newArrivals: () => ({
    text: "Check out our latest arrivals:",
    products: products.filter(p => p.newArrival).slice(0, 4)
  }),
  categories: () => ({
    text: `We have products in these categories:\n\n${categories.map(c => `• ${c.name} (${c.productCount} items)`).join('\n')}\n\nWhich category interests you?`
  }),
  notFound: (query: string) => ({
    text: `I couldn't find products matching "${query}". Try different keywords or ask me to show categories, best sellers, or trending items!`
  })
}

function generateResponse(query: string): { text: string; products?: Product[] } {
  const lowerQuery = query.toLowerCase()
  
  // Greetings
  if (/^(hi|hello|hey|good|greetings)/i.test(lowerQuery)) {
    return AI_RESPONSES.greeting()
  }
  
  // Help
  if (/help|what can you|how can you|what do you/i.test(lowerQuery)) {
    return AI_RESPONSES.help()
  }
  
  // Best sellers
  if (/best sell|popular|top sell|most bought/i.test(lowerQuery)) {
    return AI_RESPONSES.bestSellers()
  }
  
  // Trending
  if (/trend|hot|what.*new|latest trend/i.test(lowerQuery)) {
    return AI_RESPONSES.trending()
  }
  
  // New arrivals
  if (/new arrival|just arrived|newest|latest/i.test(lowerQuery)) {
    return AI_RESPONSES.newArrivals()
  }
  
  // Categories
  if (/categor|types|kinds|what.*sell|what.*have/i.test(lowerQuery)) {
    return AI_RESPONSES.categories()
  }
  
  // Price-based search
  const priceMatch = lowerQuery.match(/under\s*(\d+)|below\s*(\d+)|less than\s*(\d+)|cheap|budget|affordable/)
  const maxPrice = priceMatch ? parseInt(priceMatch[1] || priceMatch[2] || priceMatch[3] || '200') : null
  
  // Search products
  const foundProducts = searchProducts(query)
  let filteredProducts = foundProducts
  
  if (maxPrice) {
    filteredProducts = (foundProducts.length > 0 ? foundProducts : products)
      .filter(p => p.price <= maxPrice)
  }
  
  if (filteredProducts.length > 0) {
    const priceText = maxPrice ? ` under ₹${maxPrice}` : ''
    return {
      text: `I found ${filteredProducts.length} product${filteredProducts.length > 1 ? 's' : ''}${priceText} for you:`,
      products: filteredProducts.slice(0, 4)
    }
  }
  
  // Category specific
  for (const cat of categories) {
    if (lowerQuery.includes(cat.name.toLowerCase()) || lowerQuery.includes(cat.id)) {
      const catProducts = products.filter(p => p.category === cat.id)
      return {
        text: `Here are some ${cat.name} products:`,
        products: catProducts.slice(0, 4)
      }
    }
  }
  
  return AI_RESPONSES.notFound(query)
}

export function AIChatbot() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: "Hi! I'm Nova, your AI shopping assistant. How can I help you today?",
      timestamp: new Date()
    }
  ])
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages])

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus()
    }
  }, [isOpen])

  const handleSend = async (query: string) => {
    if (!query.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: query,
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    setInput('')
    setIsTyping(true)

    // Simulate AI thinking
    await new Promise(resolve => setTimeout(resolve, 800 + Math.random() * 800))

    const response = generateResponse(query)
    
    const aiMessage: Message = {
      id: (Date.now() + 1).toString(),
      role: 'assistant',
      content: response.text,
      products: response.products,
      timestamp: new Date()
    }

    setIsTyping(false)
    setMessages(prev => [...prev, aiMessage])
  }

  const handleAddToCart = (product: Product) => {
    addToCart(product)
    toast.success(`${product.name} added to cart!`)
  }

  return (
    <>
      {/* Chat Trigger Button */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        className="fixed bottom-6 right-6 z-50"
      >
        <Button
          id="ai-chat-trigger"
          size="lg"
          className={cn(
            'h-14 w-14 rounded-full shadow-lg',
            'bg-gradient-to-br from-primary to-accent hover:opacity-90',
            isOpen && 'hidden'
          )}
          onClick={() => setIsOpen(true)}
        >
          <MessageCircle className="w-6 h-6" />
        </Button>
      </motion.div>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-6 right-6 z-50 w-[380px] max-w-[calc(100vw-3rem)] h-[600px] max-h-[calc(100vh-6rem)] rounded-2xl overflow-hidden shadow-2xl border bg-background flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b bg-gradient-to-r from-primary/10 to-accent/10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                  <Bot className="w-5 h-5 text-primary-foreground" />
                </div>
                <div>
                  <h3 className="font-semibold">Nova AI Assistant</h3>
                  <p className="text-xs text-muted-foreground flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                    Online & ready to help
                  </p>
                </div>
              </div>
              <Button variant="ghost" size="icon" onClick={() => setIsOpen(false)}>
                <X className="w-5 h-5" />
              </Button>
            </div>

            {/* Messages */}
            <ScrollArea className="flex-1 p-4" ref={scrollRef}>
              <div className="space-y-4">
                {messages.map((message) => (
                  <motion.div
                    key={message.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={cn(
                      'flex gap-2',
                      message.role === 'user' ? 'justify-end' : 'justify-start'
                    )}
                  >
                    {message.role === 'assistant' && (
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center flex-shrink-0">
                        <Bot className="w-4 h-4 text-primary" />
                      </div>
                    )}
                    <div
                      className={cn(
                        'max-w-[85%] rounded-2xl px-4 py-2.5',
                        message.role === 'user'
                          ? 'bg-primary text-primary-foreground rounded-br-sm'
                          : 'bg-muted rounded-bl-sm'
                      )}
                    >
                      <p className="text-sm whitespace-pre-line">{message.content}</p>
                      
                      {/* Product Cards */}
                      {message.products && message.products.length > 0 && (
                        <div className="mt-3 space-y-2">
                          {message.products.map((product) => (
                            <div
                              key={product.id}
                              className="flex items-center gap-3 p-2 rounded-lg bg-background/50 border"
                            >
                              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center flex-shrink-0">
                                <span className="text-lg font-bold text-primary/40">
                                  {product.name.charAt(0)}
                                </span>
                              </div>
                              <div className="flex-1 min-w-0">
                                <p className="text-xs font-medium truncate">{product.name}</p>
                                <p className="text-sm font-bold text-primary">₹{product.price}</p>
                              </div>
                              <Button
                                size="sm"
                                className="h-7 text-xs"
                                onClick={() => handleAddToCart(product)}
                              >
                                Add
                              </Button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                    {message.role === 'user' && (
                      <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <User className="w-4 h-4" />
                      </div>
                    )}
                  </motion.div>
                ))}

                {/* Typing Indicator */}
                {isTyping && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex items-center gap-2"
                  >
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                      <Bot className="w-4 h-4 text-primary" />
                    </div>
                    <div className="bg-muted rounded-2xl rounded-bl-sm px-4 py-3">
                      <div className="flex gap-1">
                        <motion.div
                          animate={{ scale: [1, 1.2, 1] }}
                          transition={{ duration: 0.6, repeat: Infinity }}
                          className="w-2 h-2 rounded-full bg-muted-foreground/50"
                        />
                        <motion.div
                          animate={{ scale: [1, 1.2, 1] }}
                          transition={{ duration: 0.6, repeat: Infinity, delay: 0.15 }}
                          className="w-2 h-2 rounded-full bg-muted-foreground/50"
                        />
                        <motion.div
                          animate={{ scale: [1, 1.2, 1] }}
                          transition={{ duration: 0.6, repeat: Infinity, delay: 0.3 }}
                          className="w-2 h-2 rounded-full bg-muted-foreground/50"
                        />
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>
            </ScrollArea>

            {/* Quick Actions */}
            {messages.length <= 2 && (
              <div className="px-4 pb-2">
                <div className="flex flex-wrap gap-2">
                  {QUICK_ACTIONS.map((action) => (
                    <Button
                      key={action.label}
                      variant="outline"
                      size="sm"
                      className="h-8 rounded-full text-xs gap-1.5"
                      onClick={() => handleSend(action.query)}
                    >
                      <action.icon className="w-3 h-3" />
                      {action.label}
                    </Button>
                  ))}
                </div>
              </div>
            )}

            {/* Input */}
            <div className="p-4 border-t bg-background">
              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  handleSend(input)
                }}
                className="flex gap-2"
              >
                <Input
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask me anything..."
                  className="flex-1 rounded-full"
                  disabled={isTyping}
                />
                <Button 
                  type="submit" 
                  size="icon" 
                  className="rounded-full"
                  disabled={!input.trim() || isTyping}
                >
                  {isTyping ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Send className="w-4 h-4" />
                  )}
                </Button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
