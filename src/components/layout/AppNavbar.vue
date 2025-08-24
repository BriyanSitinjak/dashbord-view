<template>
  <nav class="navbar">
    <div class="navbar__container">
      <div class="navbar__content">
        <!-- Brand -->
        <div class="navbar__brand">
          <router-link to="/" class="navbar__logo">
            Dashboard
          </router-link>
        </div>
        
        <!-- Navigation -->
        <div class="navbar__nav">
          <router-link 
            v-for="item in navItems" 
            :key="item.path"
            :to="item.path"
            class="navbar__link"
            :class="[
              $route.path === item.path
                ? 'navbar__link--active'
                : 'navbar__link--inactive'
            ]"
          >
            {{ item.label }}
            <span 
              v-if="item.path === '/cart' && cartItemCount > 0" 
              class="navbar__cart-badge"
            >
              {{ cartItemCount }}
            </span>
          </router-link>
        </div>
        
        <!-- User Menu -->
        <div class="navbar__user">
          <div v-if="isAuthenticated" class="navbar__user-info">
            <span class="navbar__username">{{ username }}</span>
            <BaseButton 
              variant="outline" 
              size="small" 
              @click="handleLogout"
            >
              Logout
            </BaseButton>
          </div>
          <div v-else>
            <router-link to="/login">
              <BaseButton variant="primary" size="small">
                Login
              </BaseButton>
            </router-link>
          </div>
        </div>
      </div>
    </div>
  </nav>
</template>

<script setup lang="ts">
import { computed, ref, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { AuthService } from '@/services/api'
import { BaseButton } from '@/components/ui'

const router = useRouter()

const navItems = [
  { path: '/', label: 'Products' },
  { path: '/users', label: 'User' },
  { path: '/cart', label: 'Cart' },
  { path: '/checkout', label: 'Checkout' }
]

const isAuthenticated = computed(() => AuthService.isAuthenticated())
const username = computed(() => AuthService.getCurrentUser())

// Cart integration
const cartItemCount = ref(0)

const updateCartCount = () => {
  import('@/services/cart').then(({ cartService }) => {
    cartItemCount.value = cartService.getItemCount()
  })
}

// Watch for cart changes
let cartService: any = null

const initCartService = async () => {
  if (!cartService) {
    const module = await import('@/services/cart')
    cartService = module.cartService
    updateCartCount()
  }
}

// Set up a simple interval to check cart count
let cartCheckInterval: number

onMounted(() => {
  initCartService()
  cartCheckInterval = setInterval(updateCartCount, 1000)
})

onUnmounted(() => {
  if (cartCheckInterval) {
    clearInterval(cartCheckInterval)
  }
})

const handleLogout = () => {
  AuthService.logout()
  router.push('/login')
}

onMounted(() => {
  updateCartCount()
})
</script>

<style scoped>
.navbar {
  position: sticky;
  top: 0;
  z-index: 50;
  background-color: white;
  border-bottom: 1px solid #e5e7eb;
  box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06);
}

.navbar__container {
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 1rem;
}

.navbar__content {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 4rem;
}

.navbar__brand {
  display: flex;
  align-items: center;
}

.navbar__logo {
  font-size: 1.5rem;
  font-weight: 700;
  color: #1f2937;
  text-decoration: none;
  transition: color 0.2s ease;
}

.navbar__logo:hover {
  color: #2563eb;
}

.navbar__nav {
  display: none;
  align-items: center;
  gap: 2rem;
}

.navbar__link {
  position: relative;
  padding: 0.5rem 0.75rem;
  font-size: 0.875rem;
  font-weight: 500;
  text-decoration: none;
  border-radius: 0.375rem;
  transition: all 0.2s ease;
}

.navbar__link--active {
  color: #2563eb;
  background-color: #eff6ff;
}

.navbar__link--inactive {
  color: #6b7280;
}

.navbar__link--inactive:hover {
  color: #1f2937;
  background-color: #f9fafb;
}

.navbar__cart-badge {
  position: absolute;
  top: -0.25rem;
  right: -0.25rem;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 1.25rem;
  height: 1.25rem;
  font-size: 0.75rem;
  font-weight: 700;
  color: white;
  background-color: #dc2626;
  border-radius: 9999px;
}

.navbar__user {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.navbar__user-info {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.navbar__username {
  font-size: 0.875rem;
  font-weight: 500;
  color: #374151;
}

@media (min-width: 768px) {
  .navbar__nav {
    display: flex;
  }
}
</style>
