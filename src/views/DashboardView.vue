<template>
  <div class="dashboard">
    <!-- Header -->
    <div class="dashboard__header">
      <h1 class="dashboard__title">Products Dashboard</h1>
      <p class="dashboard__subtitle">Browse and manage products from FakeStore API</p>
    </div>

    <!-- Filters -->
    <div class="dashboard__filters">
      <div class="dashboard__search">
        <input
          v-model="searchQuery"
          type="text"
          placeholder="Search products..."
          class="input"
        />
      </div>
      
      <div class="min-w-[150px]">
        <select v-model="selectedCategory" class="input">
          <option value="">All Categories</option>
          <option v-for="category in uniqueCategories" :key="category" :value="category">
            {{ formatCategoryName(category) }}
          </option>
        </select>
      </div>
      
      <div class="dashboard__sort-filter">
        <select v-model="sortBy" class="input">
          <option value="title">Sort by Name</option>
          <option value="price">Sort by Price</option>
        </select>
      </div>
    </div>

    <!-- Loading State -->
    <div v-if="loading" class="dashboard__loading">
      <div class="dashboard__spinner"></div>
      <p>Loading products...</p>
    </div>

    <!-- Error State -->
    <div v-else-if="error" class="dashboard__error">
      <p>{{ error }}</p>
      <BaseButton @click="fetchProducts">Try Again</BaseButton>
    </div>

    <!-- Content -->
    <div v-else class="dashboard__content">
      <!-- Stats -->
      <div class="dashboard__stats">
        <div class="dashboard__stat">
          <span class="dashboard__stat-number">{{ filteredProducts.length }}</span>
          <span class="dashboard__stat-label">Filtered Products</span>
        </div>
        <div class="dashboard__stat">
          <span class="dashboard__stat-number">{{ products.length }}</span>
          <span class="dashboard__stat-label">Total Products</span>
        </div>
      </div>

      <!-- Products Grid -->
      <div class="dashboard__products-grid">
        <ProductCard
          v-for="product in paginatedProducts"
          :key="product.id"
          :product="product"
        />
      </div>

      <!-- Pagination -->
      <div v-if="totalPages > 1" class="dashboard__pagination">
        <BaseButton
          variant="outline"
          size="small"
          :disabled="currentPage === 1"
          @click="currentPage--"
        >
          Previous
        </BaseButton>
        
        <span class="dashboard__pagination-info">
          Page {{ currentPage }} of {{ totalPages }}
        </span>
        
        <BaseButton
          variant="outline"
          size="small"
          :disabled="currentPage === totalPages"
          @click="currentPage++"
        >
          Next
        </BaseButton>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue'
import type { Product } from '@/types'
import { FakeStoreService } from '@/services/api'
import ProductCard from '@/components/products/ProductCard.vue'
import { BaseButton } from '@/components/ui'

const products = ref<Product[]>([])
const loading = ref(false)
const error = ref('')
const searchQuery = ref('')
const selectedCategory = ref('')
const sortBy = ref('title')
const currentPage = ref(1)
const itemsPerPage = 12

/**
 * Computed property that returns unique categories from all products
 * Uses Set to remove duplicates and sorts alphabetically
 * @returns Array of unique category names
 */
const uniqueCategories = computed(() => {
  const categories = [...new Set(products.value.map(product => product.category))]
  return categories.sort()
})

/**
 * Formats category names to Title Case (first letter of each word uppercase)
 * @param category - The category string to format
 * @returns Formatted category string with proper capitalization
 */
const formatCategoryName = (category: string): string => {
  return category
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ')
}

/**
 * Computed property that filters products based on search query and category
 * Applies search filter first, then category filter, then sorting
 * @returns Filtered and sorted array of products
 */
const filteredProducts = computed(() => {
  let filtered = products.value

  // Filter by search query
  if (searchQuery.value) {
    filtered = filtered.filter(product =>
      product.title.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.value.toLowerCase())
    )
  }

  // Filter by category
  if (selectedCategory.value) {
    filtered = filtered.filter(product => product.category === selectedCategory.value)
  }

  // Sort products
  filtered.sort((a, b) => {
    if (sortBy.value === 'title') {
      return a.title.localeCompare(b.title)
    } else if (sortBy.value === 'price') {
      return a.price - b.price
    }
    return 0
  })

  return filtered
})

const totalPages = computed(() => Math.ceil(filteredProducts.value.length / itemsPerPage))

const paginatedProducts = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage
  const end = start + itemsPerPage
  return filteredProducts.value.slice(start, end)
})

const fetchProducts = async () => {
  loading.value = true
  error.value = ''
  
  try {
    const [productsData] = await Promise.all([
      FakeStoreService.getProducts()
    ])
    
    products.value = productsData
  } catch (err) {
    error.value = 'Failed to fetch products. Please try again.'
    console.error('Error fetching products:', err)
  } finally {
    loading.value = false
  }
}

const resetPagination = () => {
  currentPage.value = 1
}

// Reset pagination when filters change
watch([searchQuery, selectedCategory, sortBy], resetPagination)

onMounted(() => {
  fetchProducts()
})
</script>

<style scoped>
.dashboard {
  max-width: 1280px;
  margin: 0 auto;
  padding: 2rem 1rem;
}

.dashboard__header {
  text-align: center;
  margin-bottom: 3rem;
}

.dashboard__title {
  font-size: 2.25rem;
  font-weight: 700;
  color: #1f2937;
  margin: 0 0 0.5rem 0;
}

.dashboard__subtitle {
  font-size: 1.125rem;
  color: #6b7280;
  margin: 0;
}

.dashboard__filters {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-bottom: 2rem;
}

.dashboard__search {
  flex: 1;
  min-width: 0;
}

.dashboard__category-filter,
.dashboard__sort-filter {
  min-width: 150px;
}

.dashboard__loading,
.dashboard__error {
  text-align: center;
  padding: 4rem 2rem;
  color: #6b7280;
}

.dashboard__spinner {
  display: inline-block;
  width: 3rem;
  height: 3rem;
  border: 4px solid #e5e7eb;
  border-top: 4px solid #2563eb;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin-bottom: 1rem;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

.dashboard__content {
  margin-top: 2rem;
}

.dashboard__stats {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  margin-bottom: 2rem;
  justify-content: center;
}

.dashboard__stat {
  text-align: center;
  padding: 1.5rem;
  min-width: 120px;
}

.dashboard__stat-number {
  display: block;
  font-size: 1.875rem;
  font-weight: 700;
  color: #2563eb;
}

.dashboard__stat-label {
  font-size: 0.875rem;
  color: #6b7280;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.dashboard__products-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
  margin-bottom: 3rem;
}

.dashboard__pagination {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
}

.dashboard__pagination-info {
  color: #6b7280;
  font-weight: 500;
}

@media (min-width: 640px) {
  .dashboard__filters {
    flex-direction: row;
  }
  
  .dashboard__stats {
    flex-direction: row;
  }
  
  .dashboard__products-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1024px) {
  .dashboard__products-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (min-width: 1280px) {
  .dashboard__products-grid {
    grid-template-columns: repeat(4, 1fr);
  }
}
</style>
