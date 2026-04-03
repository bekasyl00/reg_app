<template>
  <button
    class="app-button"
    :class="[`app-button--${variant}`, { 'is-loading': isLoading }]"
    :disabled="disabled || isLoading"
    @click="$emit('click', $event)"
  >
    <div class="app-button-bg"></div>
    <div class="app-button-glow"></div>
    <AppLoader v-if="isLoading" class="app-button__loader" />
    <span :class="{ 'opacity-0': isLoading }" class="app-button__content">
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
  padding: 0.85rem 1.75rem;
  font-size: 1rem;
  font-weight: 600;
  border-radius: var(--radius-md);
  border: 1px solid transparent;
  cursor: pointer;
  transition: all var(--transition-normal);
  width: 100%;
  overflow: hidden;
  background: transparent;
  z-index: 1;
}

.app-button__content {
  position: relative;
  z-index: 3;
  transition: transform var(--transition-fast);
}

.app-button-bg {
  position: absolute;
  top: 0; left: 0; right: 0; bottom: 0;
  z-index: 2;
  transition: opacity var(--transition-normal);
  border-radius: calc(var(--radius-md) - 1px);
}

.app-button-glow {
  position: absolute;
  top: -50%; left: -50%; right: -50%; bottom: -50%;
  background: radial-gradient(circle at center, rgba(255,255,255,0.2) 0%, transparent 60%);
  z-index: 1;
  opacity: 0;
  transition: opacity var(--transition-slow);
  transform: scale(0.5);
}

.app-button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
  transform: none !important;
}

/* Primary */
.app-button--primary {
  color: white;
  border: 1px solid rgba(255,255,255,0.1);
}
.app-button--primary .app-button-bg {
  background: linear-gradient(135deg, var(--color-primary-hover), var(--color-primary));
}
.app-button--primary:not(:disabled):hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 20px -10px var(--color-primary);
}
.app-button--primary:not(:disabled):hover .app-button-bg {
  opacity: 0.9;
}
.app-button--primary:not(:disabled):hover .app-button-glow {
  opacity: 1;
  transform: scale(1);
}
.app-button--primary:not(:disabled):active {
  transform: translateY(1px);
  box-shadow: 0 5px 10px -5px var(--color-primary);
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
  z-index: 4;
}
.opacity-0 {
  opacity: 0;
}
</style>
