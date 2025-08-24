<template>
  <div id="app" class="min-h-screen">
    <AppNavbar v-if="!isLoginRoute" />
    <main class="min-h-[calc(100vh-4rem)]">
      <router-view />
    </main>
    <Toast />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import AppNavbar from '@/components/layout/AppNavbar.vue'
import { Toast } from '@/components/ui'

const route = useRoute()
const isLoginRoute = computed(() => route.name === 'login')
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
  background-color: #f9fafb;
  color: #1f2937;
  line-height: 1.6;
}

#app {
  min-height: 100vh;
}

.app-main {
  min-height: calc(100vh - 4rem);
}
</style>
