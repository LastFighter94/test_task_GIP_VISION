<script setup lang="ts">
withDefaults(
  defineProps<{
    variant?: 'primary' | 'secondary'
    type?: 'button' | 'submit' | 'reset'
    disabled?: boolean
  }>(),
  { variant: 'primary', type: 'button' },
)
</script>

<template>
  <button
    :type="type"
    :disabled="disabled"
    class="ui-button"
    :class="`ui-button--${variant}`"
  >
    <slot />
  </button>
</template>

<style>
.ui-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: var(--space-3) var(--space-10);
  border: 1px solid transparent;
  border-radius: var(--radius-control);
  font-size: 1.25rem;
  font-weight: 700;
  line-height: 1.4;
  text-align: center;
}

.ui-button--primary {
  background-color: var(--color-action-primary);
  color: var(--color-on-primary);
}

.ui-button--primary:not(:disabled, [aria-disabled="true"]):hover {
  background-color: var(--color-action-primary-hover);
}

.ui-button--primary:not(:disabled, [aria-disabled="true"]):active {
  background-color: var(--color-action-primary-active);
}

.ui-button--secondary {
  border-color: var(--color-border);
  background-color: transparent;
  color: var(--color-text);
}

.ui-button--secondary:not(:disabled, [aria-disabled="true"]):hover {
  background-color: var(--color-intro);
}

.ui-button:not(:disabled, [aria-disabled="true"]) {
  cursor: pointer;
}

.ui-button:disabled {
  opacity: 0.55;
}
</style>
