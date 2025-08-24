<template>
  <div v-if="isOpen" class="modal-overlay" @click="handleBackdropClick">
    <div class="modal-content" @click.stop>
      <!-- Header -->
      <div class="modal-header">
        <h2 class="modal-title">{{ title }}</h2>
        <button class="modal-close" @click="closeModal">
          <svg class="modal-close-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
      
      <!-- Content -->
      <div class="modal-body">
        <!-- User Details -->
        <div v-if="type === 'user' && userData" class="user-details">
          <div class="user-details__avatar">
            {{ getUserInitials(userData.username) }}
          </div>
          
          <div class="user-details__info">
            <h3 class="user-details__name">{{ userData.username }}</h3>
            <p class="user-details__email">{{ userData.email }}</p>
            <p class="user-details__username">@{{ userData.username }}</p>
          </div>
          
          <div class="user-details__section">
            <h4>Personal Information</h4>
            <div class="user-details__row">
              <span class="user-details__label">Email:</span>
              <span class="user-details__value">{{ userData.email }}</span>
            </div>            
          </div>
        </div>

        <!-- Product Details -->
        <div v-else-if="type === 'product' && productData" class="product-details">
          <div class="product-details__image-container">
            <img 
              :src="productData.image" 
              :alt="productData.title"
              class="product-details__image"
              @error="handleImageError"
            />
            <div class="product-details__category">{{ productData.category }}</div>
          </div>
          
          <div class="product-details__info">
            <h3 class="product-details__title">{{ productData.title }}</h3>
            <p class="product-details__description">{{ productData.description }}</p>
            
            <div class="product-details__price">${{ productData.price.toFixed(2) }}</div>
            
            <div class="product-details__actions">
              <BaseButton 
                variant="primary" 
                size="medium"
                :loading="addingToCart"
                @click="handleAddToCart"
                class="product-details__add-btn"
              >
                <svg class="product-details__cart-icon" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12L8.1 13h7.45c.75 0 1.41-.41 1.75-1.03L21.7 4H5.21l-.94-2H1zm16 15c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z"/>
                </svg>
                Add to Cart
              </BaseButton>
            </div>
          </div>
        </div>

        <!-- Loading State -->
        <div v-else-if="loading" class="modal-loading">
          <div class="modal-spinner"></div>
          <p>Loading details...</p>
        </div>

        <!-- Error State -->
        <div v-else-if="error" class="modal-error">
          <p>{{ error }}</p>
          <BaseButton @click="handleRetry">Try Again</BaseButton>
        </div>
      </div>
      
      <!-- Footer -->
      <div class="modal-footer">
        <BaseButton variant="outline" @click="closeModal">Close</BaseButton>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { User, Product } from '@/types'
import { BaseButton } from '@/components/ui'

// Props interface for the modal component
interface Props {
  isOpen: boolean                    // Controls modal visibility
  type: 'user' | 'product'          // Determines content type and layout
  userData?: User | null            // User data for user type modals
  productData?: Product | null      // Product data for product type modals
  loading?: boolean                 // Shows loading spinner when true
  error?: string                    // Error message to display
  addingToCart?: boolean           // Loading state for add to cart button
}

// Events that the modal can emit
interface Emits {
  (e: 'close'): void                                    // Emitted when modal is closed
  (e: 'addToCart', product: Product): void              // Emitted when add to cart is clicked
  (e: 'retry'): void                                    // Emitted when retry button is clicked
}

const props = defineProps<Props>()
const emit = defineEmits<Emits>()

/**
 * Computed property that returns the appropriate modal title
 * based on the modal type
 */
const title = computed(() => {
  if (props.type === 'user') return 'User Details'
  if (props.type === 'product') return 'Product Details'
  return 'Details'
})

/**
 * Closes the modal by emitting the close event
 * This allows parent components to handle modal state
 */
const closeModal = () => {
  emit('close')
}

/**
 * Handles backdrop clicks to close the modal
 * Provides intuitive UX for closing modals
 */
const handleBackdropClick = () => {
  closeModal()
}

/**
 * Handles add to cart button clicks for product modals
 * Emits the addToCart event with the product data
 */
const handleAddToCart = () => {
  if (props.productData) {
    emit('addToCart', props.productData)
  }
}

/**
 * Handles retry button clicks when there's an error
 * Emits the retry event for parent components to handle
 */
const handleRetry = () => {
  emit('retry')
}

/**
 * Generates user initials from username for avatar display
 * Takes the first character and converts to uppercase
 * @param username - The username to generate initials from
 * @returns Single uppercase character
 */
const getUserInitials = (username: string): string => {
  return `${username.charAt(0)}`.toUpperCase()
}

/**
 * Handles image loading errors by setting a fallback placeholder
 * @param event - The error event from the image element
 */
const handleImageError = (event: Event) => {
  const target = event.target as HTMLImageElement
  target.src = 'https://via.placeholder.com/300x300?text=No+Image'
}
</script>

<style scoped>
/* Modal overlay - covers entire screen with semi-transparent background */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 1rem;
  animation: fadeIn 0.3s ease;
}

/* Modal content container */
.modal-content {
  background: white;
  border-radius: 1rem;
  max-width: 800px;
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
  animation: slideUp 0.3s ease;
}

/* Modal header with title and close button */
.modal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1.5rem 1.5rem 1rem;
  border-bottom: 1px solid #e2e8f0;
}

.modal-title {
  font-size: 1.5rem;
  font-weight: 700;
  color: #1e293b;
  margin: 0;
}

/* Close button styling */
.modal-close {
  background: none;
  border: none;
  color: #64748b;
  cursor: pointer;
  padding: 0.5rem;
  border-radius: 0.5rem;
  transition: all 0.2s ease;
}

.modal-close:hover {
  background: #f1f5f9;
  color: #1e293b;
}

.modal-close-icon {
  width: 1.5rem;
  height: 1.5rem;
}

/* Modal body content area */
.modal-body {
  padding: 1.5rem;
}

/* Loading and error states */
.modal-loading,
.modal-error {
  text-align: center;
  padding: 3rem 1.5rem;
  color: #64748b;
}

/* Loading spinner animation */
.modal-spinner {
  width: 2rem;
  height: 2rem;
  border: 2px solid #e2e8f0;
  border-top: 2px solid #4F93EA;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin: 0 auto 1rem;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

/* Modal footer with action buttons */
.modal-footer {
  padding: 1rem 1.5rem 1.5rem;
  border-top: 1px solid #e2e8f0;
  display: flex;
  justify-content: flex-end;
}

/* ===== USER DETAILS STYLES ===== */

/* User details container */
.user-details {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

/* User avatar with gradient background */
.user-details__avatar {
  width: 5rem;
  height: 5rem;
  background: linear-gradient(135deg, #4F93EA, #1d4ed8, #7c3aed);
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 1.5rem;
  margin: 0 auto;
  box-shadow: 0 8px 20px rgba(79, 147, 234, 0.3);
}

/* User information section */
.user-details__info {
  text-align: center;
}

.user-details__name {
  font-size: 1.5rem;
  font-weight: 700;
  color: #1e293b;
  margin: 0 0 0.5rem 0;
}

.user-details__email {
  color: #64748b;
  font-size: 1rem;
  margin: 0 0 0.5rem 0;
}

.user-details__username {
  color: #4F93EA;
  font-size: 1rem;
  font-weight: 600;
  margin: 0;
}

/* User details sections with background */
.user-details__section {
  background: #f8fafc;
  padding: 1.5rem;
  border-radius: 0.75rem;
  border: 1px solid #e2e8f0;
}

.user-details__section h4 {
  font-size: 1.125rem;
  font-weight: 600;
  color: #1e293b;
  margin: 0 0 1rem 0;
}

/* User details rows for key-value pairs */
.user-details__row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.75rem 0;
  border-bottom: 1px solid #e2e8f0;
}

.user-details__row:last-child {
  border-bottom: none;
}

.user-details__label {
  color: #475569;
  font-size: 0.875rem;
  font-weight: 600;
}

.user-details__value {
  color: #1e293b;
  font-size: 0.875rem;
  font-weight: 500;
  text-align: right;
}

/* ===== PRODUCT DETAILS STYLES ===== */

/* Product details grid layout */
.product-details {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
  align-items: start;
}

/* Product image container */
.product-details__image-container {
  position: relative;
  border-radius: 0.75rem;
  overflow: hidden;
  background: #f8fafc;
}

.product-details__image {
  width: 100%;
  height: auto;
  display: block;
  transition: transform 0.3s ease;
}

.product-details__image:hover {
  transform: scale(1.05);
}

/* Product category badge */
.product-details__category {
  position: absolute;
  top: 1rem;
  left: 1rem;
  background: rgba(79, 147, 234, 0.9);
  color: white;
  padding: 0.5rem 1rem;
  border-radius: 1rem;
  font-size: 0.875rem;
  font-weight: 600;
  text-transform: capitalize;
}

/* Product information section */
.product-details__info {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.product-details__title {
  font-size: 1.75rem;
  font-weight: 700;
  color: #1e293b;
  margin: 0;
  line-height: 1.3;
}

.product-details__description {
  color: #64748b;
  font-size: 1rem;
  line-height: 1.6;
  margin: 0;
}

.product-details__price {
  font-size: 2rem;
  font-weight: 800;
  color: #059669;
  margin: 0;
}

/* Product action buttons */
.product-details__actions {
  margin-top: 1rem;
}

.product-details__add-btn {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
}

.product-details__cart-icon {
  width: 1.25rem;
  height: 1.25rem;
}

/* ===== ANIMATIONS ===== */

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes slideUp {
  from { 
    opacity: 0;
    transform: translateY(20px);
  }
  to { 
    opacity: 1;
    transform: translateY(0);
  }
}

/* ===== RESPONSIVE DESIGN ===== */

@media (max-width: 768px) {
  .modal-content {
    margin: 1rem;
    max-height: calc(100vh - 2rem);
  }
  
  /* Stack product details on mobile */
  .product-details {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
  
  .product-details__title {
    font-size: 1.5rem;
  }
  
  .product-details__price {
    font-size: 1.75rem;
  }
  
  /* Stack user details rows on mobile */
  .user-details__row {
    flex-direction: column;
    align-items: flex-start;
    gap: 0.25rem;
  }
  
  .user-details__value {
    text-align: left;
  }
}
</style>
