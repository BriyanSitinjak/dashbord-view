<template>
  <div class="checkout">
    <div class="checkout__header">
      <h1 class="checkout__title">Checkout</h1>
      <p class="checkout__subtitle">Complete your purchase</p>
    </div>

    <div class="checkout__content">
      <div class="checkout__main">
        <div class="checkout__steps">
          <div 
            v-for="(step, index) in steps" 
            :key="step.id"
            class="checkout__step"
            :class="{ 
              'checkout__step--active': currentStep === index,
              'checkout__step--completed': currentStep > index 
            }"
          >
            <div class="checkout__step-number">
              <span v-if="currentStep > index">✓</span>
              <span v-else>{{ index + 1 }}</span>
            </div>
            <span class="checkout__step-label">{{ step.label }}</span>
          </div>
        </div>

        <!-- Step 1: Shipping Information -->
        <div v-if="currentStep === 0" class="checkout__step-content">
          <BaseCard variant="elevated">
            <template #header>
              <h3 class="checkout__step-title p-3">Shipping Information</h3>
            </template>
            
            <form @submit.prevent="nextStep" class="checkout__form">
              <div class="checkout__form-row">
                <div class="checkout__form-group">
                  <label class="checkout__form-label">First Name *</label>
                  <input
                    v-model="form.firstName"
                    type="text"
                    required
                    class="checkout__form-input"
                  />
                </div>
                <div class="checkout__form-group">
                  <label class="checkout__form-label">Last Name *</label>
                  <input
                    v-model="form.lastName"
                    type="text"
                    required
                    class="checkout__form-input"
                  />
                </div>
              </div>
              
              <div class="checkout__form-actions">
                <BaseButton type="submit" variant="primary" size="large">
                  Continue to Review
                </BaseButton>
              </div>
            </form>
          </BaseCard>
        </div>

        <!-- Step 2: Confirmation -->
        <div v-if="currentStep === 1" class="checkout__step-content">
          <BaseCard variant="elevated" class="checkout__confirmation">
            <div class="checkout__confirmation-icon">🎉</div>
            <h3 class="checkout__confirmation-title">Order Confirmed!</h3>
            <p class="checkout__confirmation-message">
              Thank you for your purchase. Your order has been successfully placed.
            </p>
            <div class="checkout__confirmation-details">
              <p><strong>Order ID:</strong> #{{ orderId }}</p>
              <p><strong>Customer:</strong> {{ form.firstName }} {{ form.lastName }}</p>
              <p><strong>Total Amount:</strong> ${{ total.toFixed(2) }}</p>
            </div>
            <div class="checkout__confirmation-actions">
              <router-link to="/">
                <BaseButton variant="primary">Continue Shopping</BaseButton>
              </router-link>
            </div>
          </BaseCard>
        </div>
      </div>
      
      <div class="checkout__sidebar">
        <BaseCard variant="elevated" class="checkout-summary">
          <template #header>
            <h3 class="checkout-summary__title">Order Summary</h3>
          </template>
          
          <div class="checkout-summary__items">
            <div 
              v-for="item in orderItems" 
              :key="item.productId"
              class="checkout-summary__item"
            >
              <div class="checkout-summary__item-info">
                <span class="checkout-summary__item-title">{{ item.product.title }}</span>
                <span class="checkout-summary__item-quantity">x{{ item.quantity }}</span>
              </div>
              <span class="checkout-summary__item-price">
                ${{ (item.product.price * item.quantity).toFixed(2) }}
              </span>
            </div>
          </div>
          
          <div class="checkout-summary__totals">
            <div class="checkout-summary__row">
              <span>Subtotal:</span>
              <span>${{ subtotal.toFixed(2) }}</span>
            </div>
            <div class="checkout-summary__row">
              <span>Shipping:</span>
              <span>${{ shipping.toFixed(2) }}</span>
            </div>
            <div class="checkout-summary__row checkout-summary__row--total">
              <span>Total:</span>
              <span>${{ total.toFixed(2) }}</span>
            </div>
          </div>
        </BaseCard>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import type { CheckoutForm } from '@/types'
import { BaseCard, BaseButton } from '@/components/ui'

const router = useRouter()
const currentStep = ref(0)
const orderId = ref('')

// Mock order items for demonstration
const orderItems = ref([
  {
    productId: 1,
    quantity: 2,
    product: {
      id: 1,
      title: "Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops",
      price: 109.95,
      description: "Your perfect pack for everyday use and walks in the forest.",
      category: "men's clothing",
      image: "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_.jpg",
    }
  },
  {
    productId: 2,
    quantity: 1,
    product: {
      id: 2,
      title: "Mens Casual Premium Slim Fit T-Shirts",
      price: 22.3,
      description: "Slim-fitting style, contrast raglan long sleeve.",
      category: "men's clothing",
      image: "https://fakestoreapi.com/img/71-3HjGNDUL._AC_SY879._SX._UX._SY._UY_.jpg",
    }
  }
])

const steps = [
  { id: 'shipping', label: 'Shipping' },
  { id: 'confirmation', label: 'Confirmation' }
]

const form = ref<CheckoutForm>({
  firstName: '',
  lastName: '',
  email: '',
  address: '',
  city: '',
  zipCode: '',
  cardNumber: '',
  expiryDate: '',
  cvv: ''
})

const subtotal = computed(() => {
  return orderItems.value.reduce((sum, item) => {
    return sum + (item.product.price * item.quantity)
  }, 0)
})

const shipping = computed(() => {
  return subtotal.value > 100 ? 0 : 9.99
})

const total = computed(() => subtotal.value + shipping.value)

const nextStep = () => {
  if (currentStep.value < steps.length - 1) {
    // Generate random order ID when moving to confirmation
    if (currentStep.value === 0) {
      orderId.value = Math.random().toString(36).substr(2, 9).toUpperCase()
    }
    currentStep.value++
  }
}
</script>

<style scoped>
.checkout {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem 1rem;
}

.checkout__header {
  text-align: center;
  margin-bottom: 3rem;
}

.checkout__title {
  font-size: 2.5rem;
  font-weight: 700;
  color: #1f2937;
  margin: 0 0 0.5rem 0;
}

.checkout__subtitle {
  font-size: 1.125rem;
  color: #6b7280;
  margin: 0;
}

.checkout__content {
  display: grid;
  grid-template-columns: 1fr 350px;
  gap: 2rem;
}

.checkout__steps {
  display: flex;
  justify-content: center;
  margin-bottom: 3rem;
  gap: 2rem;
}

.checkout__step {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
}

.checkout__step-number {
  width: 2.5rem;
  height: 2.5rem;
  border-radius: 50%;
  background: #e5e7eb;
  color: #6b7280;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  transition: all 0.3s ease;
}

.checkout__step--active .checkout__step-number {
  background: #4F93EA;
  color: white;
}

.checkout__step--completed .checkout__step-number {
  background: #10b981;
  color: white;
}

.checkout__step-label {
  font-size: 0.875rem;
  color: #6b7280;
  font-weight: 500;
}

.checkout__step--active .checkout__step-label {
  color: #4F93EA;
}

.checkout__step--completed .checkout__step-label {
  color: #10b981;
}

.checkout__step-content {
  margin-bottom: 2rem;
}

.checkout__step-title {
  font-size: 1.5rem;
  font-weight: 600;
  color: #1f2937;
  margin: 0;
}

.checkout__form {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.checkout__form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
}

.checkout__form-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.checkout__form-label {
  font-weight: 500;
  color: #374151;
  font-size: 0.875rem;
}

.checkout__form-input {
  padding: 0.75rem 1rem;
  border: 1px solid #d1d5db;
  border-radius: 0.5rem;
  font-size: 1rem;
  transition: border-color 0.2s ease;
}

.checkout__form-input:focus {
  outline: none;
  border-color: #4F93EA;
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
}

.checkout__form-actions {
  display: flex;
  gap: 1rem;
  justify-content: flex-end;
  margin-top: 1rem;
}

.checkout__review {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.checkout__review-section h4 {
  font-size: 1.125rem;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 1rem 0;
}

.checkout__review-section p {
  color: #6b7280;
  margin: 0.25rem 0;
}

.checkout__order-items {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.checkout__order-item {
  display: flex;
  justify-content: space-between;
  padding: 0.5rem 0;
  border-bottom: 1px solid #e5e7eb;
}

.checkout__confirmation {
  text-align: center;
  padding: 3rem 2rem;
}

.checkout__confirmation-icon {
  font-size: 4rem;
  margin-bottom: 1rem;
}

.checkout__confirmation-title {
  font-size: 1.875rem;
  font-weight: 700;
  color: #059669;
  margin: 0 0 1rem 0;
}

.checkout__confirmation-message {
  color: #6b7280;
  margin: 0 0 2rem 0;
  font-size: 1.125rem;
}

.checkout__confirmation-details {
  background: #f9fafb;
  padding: 1.5rem;
  border-radius: 0.5rem;
  margin-bottom: 2rem;
}

.checkout__confirmation-details p {
  margin: 0.5rem 0;
  color: #374151;
}

.checkout__sidebar {
  position: sticky;
  top: 6rem;
}

.checkout-summary__title {
  font-size: 1.25rem;
  font-weight: 600;
  color: #1f2937;
  margin: 0;
}

.checkout-summary__items {
  margin-bottom: 1.5rem;
}

.checkout-summary__item {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  padding: 0.75rem 0;
  border-bottom: 1px solid #e5e7eb;
}

.checkout-summary__item-info {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  flex: 1;
  margin-right: 1rem;
}

.checkout-summary__item-title {
  font-size: 0.875rem;
  color: #1f2937;
  line-height: 1.4;
}

.checkout-summary__item-quantity {
  font-size: 0.75rem;
  color: #6b7280;
}

.checkout-summary__item-price {
  font-weight: 600;
  color: #1f2937;
  font-size: 0.875rem;
}

.checkout-summary__totals {
  border-top: 2px solid #e5e7eb;
  padding-top: 1rem;
}

.checkout-summary__row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.5rem 0;
  font-size: 0.875rem;
}

.checkout-summary__row--total {
  font-size: 1.125rem;
  font-weight: 700;
  color: #1f2937;
  border-top: 1px solid #e5e7eb;
  padding-top: 1rem;
}

@media (max-width: 1024px) {
  .checkout__content {
    grid-template-columns: 1fr;
  }
  
  .checkout__sidebar {
    position: static;
  }
}

@media (max-width: 768px) {
  .checkout {
    padding: 1rem 0.5rem;
  }
  
  .checkout__title {
    font-size: 2rem;
  }
  
  .checkout__steps {
    flex-direction: column;
    gap: 1rem;
  }
  
  .checkout__form-row {
    grid-template-columns: 1fr;
  }
  
  .checkout__form-actions {
    flex-direction: column;
  }
}
</style>
