<template>
  <div 
    v-if="modelValue" 
    class="app-alert" 
    :class="`app-alert--${type}`"
  >
    <slot />
  </div>
</template>

<script setup lang="ts">
const modelValue = defineModel<boolean>({ default: true })

withDefaults(defineProps<{
  type?: 'error' | 'success' | 'info'
}>(), {
  type: 'info'
})
</script>

<style scoped>
.app-alert {
  padding: 1rem;
  border-radius: var(--radius-md);
  font-size: 0.875rem;
  font-weight: 500;
  margin-bottom: 1rem;
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.app-alert--error {
  background-color: var(--color-danger-light);
  color: var(--color-danger);
  border: 1px solid var(--color-danger);
}

.app-alert--success {
  background-color: var(--color-success-light);
  color: var(--color-success);
  border: 1px solid var(--color-success);
}
</style>
