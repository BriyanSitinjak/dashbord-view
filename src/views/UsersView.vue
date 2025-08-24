<template>
  <div class="users">
    <!-- Header section with title and subtitle -->
    <div class="users__header">
      <h1 class="users__title">User</h1>
      <p class="users__subtitle">View User List</p>
    </div>

    <!-- Loading state with spinner -->
    <div v-if="loading" class="users__loading">
      <div class="users__spinner"></div>
      <p>Loading users...</p>
    </div>

    <!-- Error state with retry button -->
    <div v-else-if="error" class="users__error">
      <p>{{ error }}</p>
      <BaseButton @click="fetchUsers">Try Again</BaseButton>
    </div>

    <!-- Main content when data is loaded -->
    <div v-else class="users__content">
      <!-- Statistics section showing total user count -->
      <div class="users__stats">
        <div class="users__stat">
          <span class="users__stat-number">{{ users.length }}</span>
          <span class="users__stat-label">Total Users</span>
        </div>
      </div>

      <!-- Search filter section -->
      <div class="users__filters">
        <div class="users__search">
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Search users by name or email..."
            class="users__search-input"
          />
        </div>
      </div>

      <!-- Users grid displaying user cards -->
      <div class="users__grid">
        <BaseCard
          v-for="user in filteredUsers"
          :key="user.id"
          variant="elevated"
          class="user-card"
        >
          <div class="user-card__header">
            <div class="user-card__avatar">
              {{ getUserInitials(user.username) }}
            </div>
            <div class="user-card__info">
              <h3 class="user-card__name">
                {{ user.username }}
              </h3>
            </div>
          </div>

          <div class="user-card__actions">
            <BaseButton
              variant="outline"
              size="small"
              @click="openUserModal(user.id)"
            >
              View Details
            </BaseButton>
          </div>
        </BaseCard>
      </div>
    </div>

    <!-- User Details Modal -->
    <BaseModal
      :is-open="showModal"
      type="user"
      :user-data="selectedUser"
      :loading="userDetailsLoading"
      :error="userDetailsError"
      @close="closeModal"
      @retry="fetchUserDetails(selectedUserId!)"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import type { User } from '@/types'
import { UserService } from '@/services/api'
import { BaseCard, BaseButton, BaseModal } from '@/components/ui'

// Router instance for navigation
const users = ref<User[]>([])
const loading = ref(false)
const error = ref('')
const searchQuery = ref('')

// Modal state management
const showModal = ref(false)
const selectedUserId = ref<number | null>(null)
const selectedUser = ref<User | null>(null)
const userDetailsLoading = ref(false)
const userDetailsError = ref('')

/**
 * Computed property that filters users based on search query
 * Searches through both username and email fields
 * @returns Filtered array of users matching the search criteria
 */
const filteredUsers = computed(() => {
  if (!searchQuery.value) return users.value
  
  const query = searchQuery.value.toLowerCase()
  return users.value.filter(user =>
    user.username.toLowerCase().includes(query) ||
    user.email.toLowerCase().includes(query)
  )
})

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
 * Fetches all users from the API
 * Handles loading states and error handling
 */
const fetchUsers = async () => {
  loading.value = true
  error.value = ''
  
  try {
    const usersData = await UserService.getUsers()
    users.value = usersData
  } catch (err) {
    error.value = 'Failed to fetch users. Please try again.'
    console.error('Error fetching users:', err)
  } finally {
    loading.value = false
  }
}

/**
 * Opens the user details modal for a specific user
 * Fetches detailed user information and shows the modal
 * @param userId - The ID of the user to display details for
 */
const openUserModal = async (userId: number) => {
  selectedUserId.value = userId
  showModal.value = true
  selectedUser.value = null
  userDetailsError.value = ''
  await fetchUserDetails(userId)
}

/**
 * Fetches detailed user information for the modal
 * Handles loading states and error handling for individual user data
 * @param userId - The ID of the user to fetch details for
 */
const fetchUserDetails = async (userId: number) => {
  userDetailsLoading.value = true
  userDetailsError.value = ''
  
  try {
    const userData = await UserService.getUserById(userId)
    selectedUser.value = userData
  } catch (err) {
    userDetailsError.value = 'Failed to fetch user details. Please try again.'
    console.error('Error fetching user details:', err)
  } finally {
    userDetailsLoading.value = false
  }
}

/**
 * Closes the user details modal
 * Resets all modal-related state variables
 */
const closeModal = () => {
  showModal.value = false
  selectedUserId.value = null
  selectedUser.value = null
  userDetailsError.value = ''
}

// Initialize component by fetching users when mounted
onMounted(() => {
  fetchUsers()
})
</script>

<style scoped>
/* Main users container */
.users {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem 1rem;
  background: linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%);
  min-height: 100vh;
}

/* Header section styling */
.users__header {
  text-align: center;
  margin-bottom: 3rem;
}

.users__title {
  font-size: 2.5rem;
  font-weight: 800;
  background: linear-gradient(135deg, #1e40af, #4F93EA);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin: 0 0 0.5rem 0;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.users__subtitle {
  font-size: 1.125rem;
  color: #64748b;
  margin: 0;
  font-weight: 500;
}

/* Loading and error states */
.users__loading,
.users__error {
  text-align: center;
  padding: 3rem;
  color: #64748b;
}

/* Loading spinner animation */
.users__spinner {
  width: 3rem;
  height: 3rem;
  border: 3px solid #e2e8f0;
  border-top: 3px solid #4F93EA;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin: 0 auto 1rem;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

/* Statistics section */
.users__stats {
  display: flex;
  justify-content: center;
  margin-bottom: 2rem;
}

.users__stat {
  text-align: center;
  padding: 2rem;
  background: linear-gradient(135deg, #ffffff, #f8fafc);
  border-radius: 1rem;
  border: 1px solid #e2e8f0;
  min-width: 150px;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
  transition: all 0.3s ease;
}

.users__stat:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 25px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
}

.users__stat-number {
  display: block;
  font-size: 2.5rem;
  font-weight: 800;
  background: linear-gradient(135deg, #1e40af, #4F93EA);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.users__stat-label {
  color: #64748b;
  font-size: 0.875rem;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  font-weight: 600;
}

/* Search filters section */
.users__filters {
  margin-bottom: 2rem;
}

.users__search {
  max-width: 400px;
  margin: 0 auto;
}

.users__search-input {
  width: 100%;
  padding: 1rem 1.5rem;
  border: 2px solid #e2e8f0;
  border-radius: 1rem;
  font-size: 1rem;
  transition: all 0.3s ease;
  background: white;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
}

.users__search-input:focus {
  outline: none;
  border-color: #4F93EA;
  box-shadow: 0 0 0 4px rgba(59, 130, 246, 0.1), 0 4px 6px rgba(0, 0, 0, 0.1);
  transform: translateY(-1px);
}

/* Users grid layout */
.users__grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 2rem;
}

/* Individual user card styling */
.user-card {
  height: 100%;
  transition: all 0.3s ease;
  border-radius: 1.5rem;
  overflow: hidden;
  background: linear-gradient(135deg, #ffffff 0%, #f8fafc 100%);
  border: 1px solid #e2e8f0;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
}

.user-card:hover {
  transform: translateY(-8px) scale(1.02);
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
  border-color: #4F93EA;
}

/* User card header with avatar and info */
.user-card__header {
  display: flex;
  align-items: center;
  gap: 1.5rem;
  margin-bottom: 1.5rem;
  padding: 1.5rem 1.5rem 0;
}

.user-card__avatar {
  width: 4rem;
  height: 4rem;
  background: linear-gradient(135deg, #4F93EA, #1d4ed8, #7c3aed);
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 1.25rem;
  box-shadow: 0 4px 12px rgba(79, 147, 234, 0.3);
  transition: all 0.3s ease;
}

.user-card:hover .user-card__avatar {
  transform: scale(1.1);
  box-shadow: 0 8px 20px rgba(79, 147, 234, 0.4);
}

.user-card__info {
  flex: 1;
}

.user-card__name {
  font-size: 1.25rem;
  font-weight: 700;
  color: #1e293b;
  margin: 0 0 0.5rem 0;
  transition: color 0.3s ease;
}

.user-card:hover .user-card__name {
  color: #1e40af;
}

/* User card action buttons */
.user-card__actions {
  display: flex;
  gap: 0.75rem;
  padding: 0 1.5rem 1.5rem;
}

/* Responsive design for mobile devices */
@media (max-width: 768px) {
  .users {
    padding: 1rem 0.5rem;
  }
  
  .users__title {
    font-size: 2rem;
  }
  
  .users__grid {
    grid-template-columns: 1fr;
    gap: 1rem;
  }
  
  .user-card__actions {
    flex-direction: column;
  }
  
  .user-card:hover {
    transform: translateY(-4px) scale(1.01);
  }
}
</style>
