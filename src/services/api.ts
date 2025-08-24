import axios from 'axios'
import type { Product, User, CartItem } from '../types'

// Base URL for FakeStoreAPI
const API_BASE_URL = 'https://fakestoreapi.com'

// Create axios instance with base configuration
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
})

// API service class for FakeStoreAPI
export class FakeStoreService {
  static async getProducts(): Promise<Product[]> {
    try {
      const response = await apiClient.get<Product[]>('/products')
      return response.data
    } catch (error) {
      console.error('Error fetching products:', error)
      throw new Error('Failed to fetch products')
    }
  }

  static async getProductById(id: number): Promise<Product> {
    try {
      const response = await apiClient.get<Product>(`/products/${id}`)
      return response.data
    } catch (error) {
      console.error(`Error fetching product with ID ${id}:`, error)
      throw new Error(`Failed to fetch product with ID: ${id}`)
    }
  }
}

export class UserService {
  static async getUsers(): Promise<User[]> {
    try {
      const response = await apiClient.get<User[]>('/users')
      return response.data
    } catch (error) {
      console.error('Error fetching users:', error)
      throw new Error('Failed to fetch users')
    }
  }

  static async getUserById(id: number): Promise<User> {
    try {
      const response = await apiClient.get<User>(`/users/${id}`)
      return response.data
    } catch (error) {
      console.error(`Error fetching user with ID ${id}:`, error)
      throw new Error(`Failed to fetch user with ID: ${id}`)
    }
  }
}

export class CartService {
  static async getCarts(): Promise<CartItem[]> {
    try {
      const response = await apiClient.get<CartItem[]>('/carts')
      return response.data
    } catch (error) {
      console.error('Error fetching carts:', error)
      throw new Error('Failed to fetch carts')
    }
  }

  static async getCartById(id: number): Promise<CartItem> {
    try {
      const response = await apiClient.get<CartItem>(`/carts/${id}`)
      return response.data
    } catch (error) {
      console.error(`Error fetching cart with ID ${id}:`, error)
      throw new Error(`Failed to fetch cart with ID: ${id}`)
    }
  }


  static async addToCart(userId: number, productId: number, quantity: number = 1): Promise<CartItem> {
    try {
      const response = await apiClient.post<CartItem>('/carts', {
        userId,
        date: new Date().toISOString(),
        products: [{ productId, quantity }]
      })
      return response.data
    } catch (error) {
      console.error('Error adding to cart:', error)
      throw new Error('Failed to add to cart')
    }
  }
}

export class AuthService {
  static async login(username: string, password: string): Promise<boolean> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    const validCredentials = {
      username: 'johnd',
      password: 'm38rmF$'
    }
    
    if (username === validCredentials.username && password === validCredentials.password) {
      // Store authentication state in localStorage
      localStorage.setItem('isAuthenticated', 'true')
      localStorage.setItem('username', username)
      return true
    }
    
    return false
  }

  static logout(): void {
    localStorage.removeItem('isAuthenticated')
    localStorage.removeItem('username')
  }

  static isAuthenticated(): boolean {
    return localStorage.getItem('isAuthenticated') === 'true'
  }

  static getCurrentUser(): string | null {
    return localStorage.getItem('username')
  }
}
