<template>
  <div class="login-container">
    <!-- Background decorative elements -->
    <div class="background-elements">
      <div class="floating-circle floating-circle--top-right"></div>
      <div class="floating-circle floating-circle--bottom-left"></div>
      <div class="floating-circle floating-circle--center"></div>
    </div>

    <div class="login-content">
      <div class="login-card">
        <div class="login-header">
          <h1 class="login-title">Welcome Back</h1>
          <p class="login-subtitle">Sign in to your dashboard account</p>
        </div>

        <form @submit.prevent="handleLogin" class="login-form">
          <div class="form-group">
            <FormLabel 
              htmlFor="username"
            >
              Username
            </FormLabel>
            <input
              id="username"
              v-model="form.username"
              type="text"
              required
              class="form-input form-input--username"
              placeholder="Enter your username"
            />
          </div>

          <div class="form-group">
            <FormLabel 
              htmlFor="password" 
            >
              Password
            </FormLabel>
            <input
              id="password"
              v-model="form.password"
              type="password"
              required
              class="form-input form-input--password"
              placeholder="Enter your password"
            />
          </div>

          <div v-if="error" class="error-message">
            {{ error }}
          </div>

          <button
            type="submit"
            class="submit-button"
            :disabled="loading"
          >
            <div v-if="loading" class="loading-spinner"></div>
            <span v-else>Sign In</span>
          </button>
        </form>

        <div class="demo-credentials">
          <div class="demo-icon">
            <svg class="demo-icon__svg" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
            </svg>
          </div>
          <p class="demo-title">Demo Credentials</p>
          <div class="demo-content">
            <span class="credential-item credential-item--username">
              <strong>Username:</strong> johnd
            </span>
            <span class="credential-item credential-item--password">
              <strong>Password:</strong> m38rmF$
            </span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { AuthService } from '@/services/api'
import type { LoginForm } from '@/types'
import { FormLabel } from '@/components/ui'

// Router instance for navigation
const router = useRouter()

// Loading state for login process
const loading = ref(false)

// Error state for login process
const error = ref('')

// Form state for login credentials
const form = ref<LoginForm>({
  username: '',
  password: ''
})

// Handles the login process
const handleLogin = async () => {
  loading.value = true
  error.value = ''

  try {
    const success = await AuthService.login(form.value.username, form.value.password)
    
    if (success) {
      router.push('/')
    } else {
      error.value = 'Invalid username or password. Please try again.'
    }
  } catch (err) {
    error.value = 'An error occurred during login. Please try again.'
    console.error('Login error:', err)
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
/* Container and Layout */
.login-container {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem 1rem;
  background: #f8fafc;
  position: relative;
  overflow: hidden;
}

.login-content {
  width: 100%;
  max-width: 400px;
  position: relative;
  z-index: 10;
}

.login-card {
  padding: 2.5rem;
  background: white;
  border-radius: 1rem;
  box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.1);
  border: 1px solid #e2e8f0;
}

/* Background Elements */
.background-elements {
  position: absolute;
  inset: 0;
  overflow: hidden;
}

.floating-circle {
  position: absolute;
  border-radius: 50%;
  opacity: 0.05;
  filter: blur(40px);
}

.floating-circle--top-right {
  top: -10rem;
  right: -10rem;
  width: 20rem;
  height: 20rem;
  background: #4F93EA;
}

.floating-circle--bottom-left {
  bottom: -10rem;
  left: -10rem;
  width: 20rem;
  height: 20rem;
  background: #4F93EA;
}

.floating-circle--center {
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 24rem;
  height: 24rem;
  background: #4F93EA;
  opacity: 0.03;
}

/* Header Section */
.login-header {
  text-align: center;
  margin-bottom: 2rem;
}

.login-title {
  font-size: 1.875rem;
  font-weight: 700;
  margin: 0 0 0.5rem 0;
  color: #1e293b;
}

.login-subtitle {
  color: #64748b;
  margin: 0;
}

/* Form Section */
.login-form {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.form-input {
  width: 100%;
  padding: 0.75rem 1rem;
  border: 2px solid #e2e8f0;
  border-radius: 0.75rem;
  font-size: 1rem;
  transition: all 0.3s ease;
  background-color: #f8fafc;
}

.form-input--username {
  border-color: #e2e8f0;
}

.form-input--username:focus {
  outline: none;
  border-color: #4F93EA;
  box-shadow: 0 0 0 4px rgba(79, 147, 234, 0.1);
  background-color: white;
}

.form-input--username:hover {
  background-color: white;
  border-color: #4F93EA;
}

.form-input--password {
  border-color: #e2e8f0;
}

.form-input--password:focus {
  outline: none;
  border-color: #4F93EA;
  box-shadow: 0 0 0 4px rgba(79, 147, 234, 0.1);
  background-color: white;
}

.form-input--password:hover {
  background-color: white;
  border-color: #4F93EA;
}

.error-message {
  background: #fef2f2;
  color: #dc2626;
  padding: 0.75rem 1rem;
  border-radius: 0.75rem;
  border: 2px solid #fecaca;
  font-size: 0.875rem;
  box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1);
}

/* Submit Button */
.submit-button {
  width: 100%;
  margin-top: 0.5rem;
  padding: 0.75rem 1.5rem;
  background: #4F93EA;
  color: white;
  font-weight: 500;
  border-radius: 0.5rem;
  border: none;
  cursor: pointer;
  transform: scale(1);
  transition: all 0.3s ease;
  box-shadow: 0 4px 14px 0 rgba(79, 147, 234, 0.3);
}

.submit-button:hover:not(:disabled) {
  transform: scale(1.02);
  background: #4F93EA;
  box-shadow: 0 6px 20px 0 rgba(79, 147, 234, 0.4);
}

.submit-button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.loading-spinner {
  animation: spin 1s linear infinite;
  border: 2px solid currentColor;
  border-radius: 50%;
  border-top-color: transparent;
  width: 1rem;
  height: 1rem;
  margin: 0 auto;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

/* Demo Credentials */
.demo-credentials {
  margin-top: 2rem;
  padding: 1.5rem;
  background: #f8fafc;
  border-radius: 0.75rem;
  text-align: center;
  border: 1px solid #e2e8f0;
  box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1);
}

.demo-icon {
  width: 2rem;
  height: 2rem;
  background: #4F93EA;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 0.75rem;
}

.demo-icon__svg {
  width: 0.75rem;
  height: 0.75rem;
  color: white;
}

.demo-title {
  font-weight: 600;
  color: #374151;
  margin: 0 0 0.5rem 0;
  font-size: 0.875rem;
}

.demo-content {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  justify-content: center;
  align-items: center;
}

.credential-item {
  display: inline-block;
  padding: 0.25rem 0.5rem;
  border-radius: 0.375rem;
  border: 1px solid;
  font-size: 0.875rem;
}

.credential-item--username {
  background-color: white;
  border-color: #4F93EA;
}

.credential-item--username strong {
  color: #4F93EA;
}

.credential-item--password {
  background-color: white;
  border-color: #4F93EA;
}

.credential-item--password strong {
  color: #4F93EA;
}

/* Responsive Design */
@media (max-width: 480px) {
  .login-card {
    padding: 1.5rem;
  }
  
  .login-title {
    font-size: 1.5rem;
  }
  
  .demo-content {
    flex-direction: column;
  }
}

@media (min-width: 640px) {
  .demo-content {
    flex-direction: row;
  }
}
</style>

