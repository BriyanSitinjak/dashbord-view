<template>
  <label :for="htmlFor" class="block text-sm font-semibold text-gray-700 flex items-center gap-2">
    <svg v-if="icon" class="w-4 h-4" :class="iconColor" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" :d="iconPath"></path>
    </svg>
    <slot></slot>
  </label>
</template>

<script setup lang="ts">
interface Props {
  htmlFor?: string
  icon?: boolean
  iconPath?: string
  iconColor?: string
}

withDefaults(defineProps<Props>(), {
  htmlFor: '',
  icon: false,
  iconPath: '',
  iconColor: 'text-purple-500'
})
</script>
