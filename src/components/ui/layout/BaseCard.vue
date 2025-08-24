<template>
  <div :class="[
    customClasses || 'card',
    paddingClasses[padding],
    { 'hover:shadow-medium transition-shadow duration-200': hover && !customClasses }
  ]">
    <div v-if="$slots.header" class="px-6 py-4 border-b border-gray-200">
      <slot name="header" />
    </div>
    
    <div :class="contentClasses">
      <slot />
    </div>
    
    <div v-if="$slots.footer" class="px-6 py-4 border-t border-gray-200 bg-gray-50">
      <slot name="footer" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  padding?: 'none' | 'small' | 'medium' | 'large'
  hover?: boolean
  variant?: 'default' | 'elevated' | 'outlined'
  customClasses?: string
}

const props = withDefaults(defineProps<Props>(), {
  padding: 'medium',
  hover: false,
  variant: 'default',
  customClasses: ''
})

const paddingClasses = {
  none: '',
  small: 'p-4',
  medium: 'p-6',
  large: 'p-8'
}

const contentClasses = computed(() => {
  if (props.padding === 'none') return ''
  return 'px-6 py-4'
})
</script>
