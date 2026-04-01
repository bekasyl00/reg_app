<template>
  <div class="app-input-wrapper">
    <label v-if="label" class="app-input-label" :for="id">{{ label }}</label>
    <div class="app-input-container">
      <input
        :id="id"
        class="app-input"
        :class="{ 'has-error': error }"
        v-model="model"
        v-bind="$attrs"
      />
    </div>
    <Transition name="fade">
      <span v-if="error" class="app-input-error">{{ error }}</span>
    </Transition>
  </div>
</template>

<script setup lang="ts">
import { useId } from 'vue'

defineOptions({ inheritAttrs: false })

defineProps<{
  label?: string
  error?: string | boolean
}>()

const id = useId()
const model = defineModel<string>()
</script>

<style scoped>
.app-input-wrapper {
  display: flex;
  flex-direction: column;
  gap: 0.375rem;
  text-align: left;
}

.app-input-label {
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--color-text-main);
}

.app-input {
  width: 100%;
  padding: 0.75rem 1rem;
  font-size: 1rem;
  color: var(--color-text-main);
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  transition: all var(--transition-fast);
  outline: none;
}

.app-input::placeholder {
  color: var(--color-text-muted);
}

.app-input:hover {
  border-color: var(--color-border-hover);
}

.app-input:focus {
  border-color: var(--color-primary);
  box-shadow: var(--shadow-focus);
}

.app-input.has-error {
  border-color: var(--color-danger);
}
.app-input.has-error:focus {
  box-shadow: var(--shadow-focus-danger);
}

.app-input-error {
  font-size: 0.875rem;
  color: var(--color-danger);
  margin-top: 0.1rem;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity var(--transition-fast), transform var(--transition-fast);
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: translateY(-4px);
}
</style>
