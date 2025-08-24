import type { Product } from '@/types'

export interface CartItem {
  product: Product
  quantity: number
}

export interface Cart {
  items: CartItem[]
  total: number
  itemCount: number
}

class CartService {
  private cart: Cart = {
    items: [],
    total: 0,
    itemCount: 0
  }

  constructor() {
    this.loadFromLocalStorage()
  }

  private loadFromLocalStorage() {
    const savedCart = localStorage.getItem('cart')
    if (savedCart) {
      try {
        this.cart = JSON.parse(savedCart)
      } catch (error) {
        console.error('Error loading cart from localStorage:', error)
        this.cart = { items: [], total: 0, itemCount: 0 }
      }
    }
  }

  private saveToLocalStorage() {
    localStorage.setItem('cart', JSON.stringify(this.cart))
  }

  private updateTotals() {
    this.cart.total = this.cart.items.reduce((sum, item) => sum + (item.product.price * item.quantity), 0)
    this.cart.itemCount = this.cart.items.reduce((sum, item) => sum + item.quantity, 0)
  }

  addToCart(product: Product, quantity: number = 1): Cart {
    const existingItem = this.cart.items.find(item => item.product.id === product.id)
    
    if (existingItem) {
      existingItem.quantity += quantity
    } else {
      this.cart.items.push({ product, quantity })
    }
    
    this.updateTotals()
    this.saveToLocalStorage()
    return this.cart
  }

  removeFromCart(productId: number): Cart {
    this.cart.items = this.cart.items.filter(item => item.product.id !== productId)
    this.updateTotals()
    this.saveToLocalStorage()
    return this.cart
  }

  updateQuantity(productId: number, quantity: number): Cart {
    if (quantity <= 0) {
      return this.removeFromCart(productId)
    }
    
    const item = this.cart.items.find(item => item.product.id === productId)
    if (item) {
      item.quantity = quantity
      this.updateTotals()
      this.saveToLocalStorage()
    }
    
    return this.cart
  }

  getCart(): Cart {
    return { ...this.cart }
  }

  clearCart(): Cart {
    this.cart = { items: [], total: 0, itemCount: 0 }
    this.saveToLocalStorage()
    return this.cart
  }

  getItemCount(): number {
    return this.cart.itemCount
  }

  getTotal(): number {
    return this.cart.total
  }
}

// Export a singleton instance
export const cartService = new CartService()
