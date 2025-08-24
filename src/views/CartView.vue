<template>
  <div class="cart">
    <div class="cart__header">
      <h1 class="cart__title">Shopping Cart</h1>
      <p class="cart__subtitle">Review your items and proceed to checkout</p>
    </div>

    <div v-if="loading" class="cart__loading">
      <div class="cart__spinner"></div>
      <p>Loading cart...</p>
    </div>

    <div v-else-if="error" class="cart__error">
      <p>{{ error }}</p>
      <BaseButton @click="fetchCart">Try Again</BaseButton>
    </div>

    <div v-else-if="!cart || cart.items.length === 0" class="cart__empty">
      <h3 class="cart__empty-title">Your cart is empty</h3>
      <p class="cart__empty-text">Add some products to get started!</p>
      <router-link to="/">
        <BaseButton variant="primary">Browse Products</BaseButton>
      </router-link>
    </div>

    <div v-else class="cart__content">
      <div class="cart__main">
        <div class="cart__items">
          <BaseCard
            v-for="item in cart.items"
            :key="item.product.id"
            variant="elevated"
            class="cart-item"
          >
            <div class="cart-item__image">
              <img 
                :src="item.product.image" 
                :alt="item.product.title"
                class="cart-item__img"
              />
            </div>
            
            <div class="cart-item__details">
              <h3 class="cart-item__title">{{ item.product.title }}</h3>
              <p class="cart-item__category">{{ item.product.category }}</p>
              <div class="cart-item__price">${{ item.product.price.toFixed(2) }}</div>
            </div>
            
            <div class="cart-item__quantity">
              <label class="cart-item__quantity-label">Quantity:</label>
              <div class="cart-item__quantity-controls">
                <BaseButton
                  variant="outline"
                  size="small"
                  @click="updateQuantity(item.product.id, item.quantity - 1)"
                  :disabled="item.quantity <= 1"
                >
                  -
                </BaseButton>
                <span class="cart-item__quantity-value">{{ item.quantity }}</span>
                <BaseButton
                  variant="outline"
                  size="small"
                  @click="updateQuantity(item.product.id, item.quantity + 1)"
                >
                  +
                </BaseButton>
              </div>
            </div>
            
            <div class="cart-item__total">
              <span class="cart-item__total-label">Total:</span>
              <span class="cart-item__total-value">
                ${{ (item.product.price * item.quantity).toFixed(2) }}
              </span>
            </div>
            
            <div class="cart-item__actions">
                <BaseButton
                  variant="danger"
                  size="small"
                  @click="removeItem(item.product.id)"
                >
                  Remove
                </BaseButton>
            </div>
          </BaseCard>
        </div>
      </div>
      
      <div class="cart__sidebar">
        <BaseCard variant="elevated" class="cart-summary">
          <template #header>
            <h3 class="cart-summary__title">Order Summary</h3>
          </template>
          
          <div class="cart-summary__details">
            <div class="cart-summary__row">
              <span>Subtotal:</span>
              <span>${{ subtotal.toFixed(2) }}</span>
            </div>
            <div class="cart-summary__row">
              <span>Shipping:</span>
              <span>${{ shipping.toFixed(2) }}</span>
            </div>
            <div class="cart-summary__row cart-summary__row--total">
              <span>Total:</span>
              <span>${{ total.toFixed(2) }}</span>
            </div>
          </div>
          
          <template #footer>
            <div class="cart-summary__actions">
              <BaseButton
                variant="primary"
                size="large"
                class="cart-summary__checkout"
                @click="proceedToCheckout"
              >
                Proceed to Checkout
              </BaseButton>
              <BaseButton
                variant="outline"
                size="medium"
                @click="continueShopping"
              >
                Continue Shopping
              </BaseButton>
            </div>
          </template>
        </BaseCard>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue'
import { useRouter } from 'vue-router'
import { cartService } from '@/services/cart'
import type { Cart } from '@/services/cart'
import { BaseCard, BaseButton } from '@/components/ui'

const router = useRouter()
const cart = ref<Cart | null>(null)
const loading = ref(false)
const error = ref('')

// Calculates the subtotal price of all items in cart
const subtotal = computed(() => {
  if (!cart.value) return 0
  return cart.value.items.reduce((sum, item) => {
    return sum + (item.product.price * item.quantity)
  }, 0)
})

// Calculates shipping cost based on subtotal (free if over $100)
const shipping = computed(() => {
  return subtotal.value > 100 ? 0 : 9.99
})

// Calculates total price including shipping
const total = computed(() => subtotal.value + shipping.value)

// Fetches the current cart data from the cart service
const fetchCart = async () => {
  loading.value = true
  error.value = ''
  
  try {
    // Get cart from local cart service
    await new Promise(resolve => setTimeout(resolve, 500)) // Simulate API delay
    cart.value = cartService.getCart()
  } catch (err) {
    error.value = 'Failed to fetch cart. Please try again.'
    console.error('Error fetching cart:', err)
  } finally {
    loading.value = false
  }
}

// Updates the quantity of an item in the cart
const updateQuantity = (productId: number, newQuantity: number) => {
  if (!cart.value || newQuantity < 1) return
  
  cartService.updateQuantity(productId, newQuantity)
  cart.value = cartService.getCart()
}

// Removes an item from the cart
const removeItem = (productId: number) => {
  if (!cart.value) return
  
  cartService.removeFromCart(productId)
  cart.value = cartService.getCart()
  
  if (cart.value.items.length === 0) {
    cart.value = null
  }
}

// Navigates to checkout page
const proceedToCheckout = () => {
  router.push('/checkout')
}

// Navigates back to products page
const continueShopping = () => {
  router.push('/')
}

// Watch for cart changes and refresh display
watch(() => cartService.getCart(), (newCart) => {
  cart.value = newCart
}, { deep: true })

onMounted(() => {
  fetchCart()
})
</script>

<style scoped>
.cart {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem 1rem;
}

.cart__header {
  text-align: center;
  margin-bottom: 3rem;
}

.cart__title {
  font-size: 2.5rem;
  font-weight: 700;
  color: #1f2937;
  margin: 0 0 0.5rem 0;
}

.cart__subtitle {
  font-size: 1.125rem;
  color: #6b7280;
  margin: 0;
}

.cart__loading,
.cart__error,
.cart__empty {
  text-align: center;
  padding: 3rem;
  color: #6b7280;
}

.cart__spinner {
  width: 3rem;
  height: 3rem;
  border: 3px solid #e5e7eb;
  border-top: 3px solid #4F93EA;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin: 0 auto 1rem;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

.cart__empty-icon {
  font-size: 4rem;
  margin-bottom: 1rem;
}

.cart__empty-title {
  font-size: 1.5rem;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 0.5rem 0;
}

.cart__empty-text {
  color: #6b7280;
  margin: 0 0 1.5rem 0;
}

.cart__content {
  display: grid;
  grid-template-columns: 1fr 350px;
  gap: 2rem;
}

.cart__items {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.cart-item {
  display: grid;
  grid-template-columns: 100px 1fr auto auto auto;
  gap: 1.5rem;
  align-items: center;
}

.cart-item__image {
  width: 100px;
  height: 100px;
}

.cart-item__img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 0.5rem;
}

.cart-item__title {
  font-size: 1.125rem;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 0.5rem 0;
  line-height: 1.4;
}

.cart-item__category {
  color: #6b7280;
  font-size: 0.875rem;
  margin: 0 0 0.5rem 0;
  text-transform: capitalize;
}

.cart-item__price {
  font-size: 1.25rem;
  font-weight: 600;
  color: #059669;
  margin: 0;
}

.cart-item__quantity {
  text-align: center;
}

.cart-item__quantity-label {
  display: block;
  color: #6b7280;
  font-size: 0.875rem;
  margin-bottom: 0.5rem;
}

.cart-item__quantity-controls {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.cart-item__quantity-value {
  min-width: 2rem;
  text-align: center;
  font-weight: 600;
  color: #1f2937;
}

.cart-item__total {
  text-align: center;
}

.cart-item__total-label {
  display: block;
  color: #6b7280;
  font-size: 0.875rem;
  margin-bottom: 0.25rem;
}

.cart-item__total-value {
  font-size: 1.25rem;
  font-weight: 700;
  color: #1f2937;
}

.cart__sidebar {
  position: sticky;
  top: 6rem;
}

.cart-summary__title {
  font-size: 1.25rem;
  font-weight: 600;
  color: #1f2937;
  margin: 0;
}

.cart-summary__details {
  margin-bottom: 1.5rem;
}

.cart-summary__row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.75rem 0;
  border-bottom: 1px solid #e5e7eb;
}

.cart-summary__row:last-child {
  border-bottom: none;
}

.cart-summary__row--total {
  font-size: 1.25rem;
  font-weight: 700;
  color: #1f2937;
  border-top: 2px solid #e5e7eb;
  padding-top: 1rem;
}

.cart-summary__actions {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.cart-summary__checkout {
  width: 100%;
}

@media (max-width: 1024px) {
  .cart__content {
    grid-template-columns: 1fr;
  }
  
  .cart__sidebar {
    position: static;
  }
}

@media (max-width: 768px) {
  .cart {
    padding: 1rem 0.5rem;
  }
  
  .cart__title {
    font-size: 2rem;
  }
  
  .cart-item {
    grid-template-columns: 1fr;
    text-align: center;
    gap: 1rem;
  }
  
  .cart-item__image {
    width: 150px;
    height: 150px;
    margin: 0 auto;
  }
  
  .cart-item__quantity,
  .cart-item__total {
    text-align: center;
  }
}
</style>
