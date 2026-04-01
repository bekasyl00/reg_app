<template>
  <button
    class="app-button"
    :class="[`app-button--${variant}`, { 'is-loading': isLoading }]"
    :disabled="disabled || isLoading"
    @click="$emit('click', $event)"
  >
    <AppLoader v-if="isLoading" class="app-button__loader" />
    <span :class="{ 'opacity-0': isLoading }">
      <slot />
    </span>
  </button>
</template>

<script setup lang="ts">
import AppLoader from './AppLoader.vue'

withDefaults(defineProps<{
  variant?: 'primary' | 'secondary' | 'danger'
  disabled?: boolean
  isLoading?: boolean
}>(), {
  variant: 'primary',
  disabled: false,
  isLoading: false
})
defineEmits(['click'])
</script>

<style scoped>
.app-button {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 0.75rem 1.5rem;
  font-size: 1rem;
  font-weight: 500;
  border-radius: var(--radius-md);
  border: 1px solid transparent;
  cursor: pointer;
  transition: all var(--transition-fast);
  width: 100%;
}

.app-button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.app-button--primary {
  background-color: var(--color-primary);
  color: white;
  box-shadow: var(--shadow-sm);
}
.app-button--primary:not(:disabled):hover {
  background-color: var(--color-primary-hover);
  box-shadow: var(--shadow-md);
}
.app-button--primary:not(:disabled):focus-visible {
  outline: none;
  box-shadow: var(--shadow-focus);
}

.app-button__loader {
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
}
.opacity-0 {
  opacity: 0;
}
</style>
