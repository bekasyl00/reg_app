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
      <div class="app-input-glow"></div>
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
  gap: 0.5rem;
  text-align: left;
  width: 100%;
}

.app-input-label {
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--color-text-main);
  letter-spacing: 0.01em;
  margin-left: 0.25rem;
}

.app-input-container {
  position: relative;
  width: 100%;
}

.app-input {
  width: 100%;
  padding: 0.85rem 1rem;
  font-size: 1rem;
  color: var(--color-text-main);
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  transition: all var(--transition-normal);
  outline: none;
  box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.2);
  z-index: 2;
  position: relative;
  backdrop-filter: blur(8px);
}

.app-input::placeholder {
  color: var(--color-text-muted);
}

.app-input-glow {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  border-radius: var(--radius-md);
  background: var(--color-glow);
  opacity: 0;
  transition: opacity var(--transition-normal);
  filter: blur(12px);
  z-index: 1;
  pointer-events: none;
}

.app-input:hover {
  border-color: var(--color-border-hover);
  background-color: var(--color-surface-hover);
}

.app-input:focus {
  border-color: var(--color-primary);
  background-color: var(--color-surface-hover);
}

.app-input:focus + .app-input-glow {
  opacity: 0.6;
}

.app-input.has-error {
  border-color: var(--color-danger);
}
.app-input.has-error:focus {
  box-shadow: none;
}
.app-input.has-error:focus + .app-input-glow {
  background: var(--color-danger-light);
  opacity: 0.8;
}

.app-input-error {
  font-size: 0.8rem;
  color: var(--color-danger);
  margin-left: 0.25rem;
  font-weight: 500;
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
