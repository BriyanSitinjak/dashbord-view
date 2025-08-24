// API response interface
export interface ApiResponse<T> {
  data: T
  status: number
  message?: string
}

// Login form interface
export interface LoginForm {
  username: string
  password: string
}

// User interface for authentication and user management
export interface User {
  id: number
  username: string
  email: string
  password: string
}

// Product interface based on FakeStoreAPI structure
export interface Product {
  id: number
  title: string
  price: number
  description: string
  category: string
  image: string
}

// Cart item interface
export interface CartItem {
  id: number
  userId: number
  date: string
  products: Product[]
}

// Checkout form interface
export interface CheckoutForm {
  firstName: string
  lastName: string
  email: string
  address: string
  city: string
  zipCode: string
  cardNumber: string
  expiryDate: string
  cvv: string
}
