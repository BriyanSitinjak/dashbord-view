<template>
  <BaseCard variant="elevated" class="product-card">
    <!-- Product image container with category badge -->
    <div class="product-card__image-container">
      <img 
        :src="product.image" 
        :alt="product.title"
        class="product-card__image"
        @error="handleImageError"
      />
      <div class="product-card__category">{{ product.category }}</div>
    </div>
    
    <!-- Product content section -->
    <div class="product-card__content">
      <h3 class="product-card__title">{{ product.title }}</h3>
      <p class="product-card__description">{{ truncatedDescription }}</p>
      
      <div class="product-card__price">${{ product.price.toFixed(2) }}</div>
      
      <!-- Action buttons -->
      <div class="product-card__actions">
        <BaseButton 
          variant="primary" 
          size="small"
          :loading="addingToCart"
          @click="handleAddToCart"
        >
          Add to Cart
        </BaseButton>
        <BaseButton 
          variant="outline" 
          size="small"
          @click="openProductModal"
        >
          View Details
        </BaseButton>
      </div>
    </div>
    
    <!-- Product Details Modal -->
    <BaseModal
      :is-open="showModal"
      type="product"
      :product-data="product"
      :adding-to-cart="addingToCart"
      @close="closeModal"
      @add-to-cart="handleModalAddToCart"
    />
  </BaseCard>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import type { Product } from '@/types'
import { BaseCard, BaseButton, BaseModal } from '@/components/ui'

// Props interface for the product card
interface Props {
  product: Product
}

const props = defineProps<Props>()

// Component state
const addingToCart = ref(false)
const showModal = ref(false)

/**
 * Computed property that truncates product description to 100 characters
 * Adds ellipsis (...) if description is longer than 100 characters
 * @returns Truncated description string
 */
const truncatedDescription = computed(() => {
  if (props.product.description.length <= 100) {
    return props.product.description
  }
  return props.product.description.substring(0, 100) + '...'
})

/**
 * Handles image loading errors by setting a fallback placeholder image
 * @param event - The error event from the image element
 */
const handleImageError = (event: Event) => {
  const target = event.target as HTMLImageElement
  target.src = 'https://via.placeholder.com/300x300?text=No+Image'
}

/**
 * Handles adding the product to cart
 * Simulates API call and updates local cart state
 * Shows success toast notification
 */
const handleAddToCart = async () => {
  addingToCart.value = true
  try {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    // Add to local cart service
    import('@/services/cart').then(({ cartService }) => {
      cartService.addToCart(props.product)
      console.log('Added to cart:', props.product.id)
      
      // Show success message via custom event
      const event = new CustomEvent('show-toast', {
        detail: {
          message: `${props.product.title} added to cart!`,
          type: 'success'
        }
      })
      window.dispatchEvent(event)
    })
  } catch (error) {
    console.error('Failed to add to cart:', error)
  } finally {
    addingToCart.value = false
  }
}

/**
 * Opens the product details modal
 * Sets the modal state to visible
 */
const openProductModal = () => {
  showModal.value = true
}

/**
 * Closes the product details modal
 * Resets the modal state
 */
const closeModal = () => {
  showModal.value = false
}

/**
 * Handles add to cart action from the modal
 * Closes the modal after adding to cart
 * @param product - The product to add to cart
 */
const handleModalAddToCart = (product: Product) => {
  console.log('Added to cart from modal:', product.id)
  closeModal()
}
</script>

<style scoped>
/* Product card container */
.product-card {
  height: 100%;
  display: flex;
  flex-direction: column;
}

/* Product image container with relative positioning for category badge */
.product-card__image-container {
  position: relative;
  height: 200px;
  overflow: hidden;
}

/* Product image with hover effects */
.product-card__image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.product-card:hover .product-card__image {
  transform: scale(1.05);
}

/* Category badge positioned on top of image */
.product-card__category {
  position: absolute;
  top: 0.75rem;
  left: 0.75rem;
  background: rgba(79, 147, 234, 0.9);
  color: white;
  padding: 0.25rem 0.75rem;
  border-radius: 1rem;
  font-size: 0.75rem;
  font-weight: 500;
  text-transform: capitalize;
}

/* Product content section */
.product-card__content {
  flex: 1;
  display: flex;
  flex-direction: column;
  padding: 1.5rem;
}

/* Product title with line clamping */
.product-card__title {
  font-size: 1.125rem;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 0.75rem 0;
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* Product description */
.product-card__description {
  color: #6b7280;
  font-size: 0.875rem;
  line-height: 1.5;
  margin: 0 0 1rem 0;
  flex: 1;
}

/* Product price styling */
.product-card__price {
  font-size: 1.5rem;
  font-weight: 700;
  color: #059669;
  margin-bottom: 1.5rem;
}

/* Action buttons container */
.product-card__actions {
  display: flex;
  gap: 0.75rem;
  margin-top: auto;
}

/* Responsive design for mobile devices */
@media (max-width: 640px) {
  .product-card__actions {
    flex-direction: column;
  }
}
</style>
