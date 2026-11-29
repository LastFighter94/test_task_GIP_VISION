<script setup lang="ts">
import { useTemplateRef } from 'vue'

withDefaults(
  defineProps<{
    variant?: 'primary' | 'secondary'
    size?: 'regular' | 'compact'
    type?: 'button' | 'submit' | 'reset'
    disabled?: boolean
  }>(),
  { variant: 'primary', size: 'regular', type: 'button' },
)

const button = useTemplateRef<HTMLButtonElement>('button')
defineExpose({
  focus: () => button.value?.focus(),
})
</script>

<template>
  <button
    ref="button"
    :type="type"
    :disabled="disabled"
    class="ui-button"
    :class="[`ui-button--${variant}`, `ui-button--${size}`]"
  >
    <slot />
  </button>
</template>

<style>
.ui-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: var(--space-3) 2.375rem;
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

.ui-button--compact {
  padding: var(--space-2) var(--space-4);
  border-radius: 0.25rem;
  font-size: 1rem;
  line-height: 1.3;
}

@media (max-width: 36rem) {
  .ui-button--regular {
    padding-inline: var(--space-5);
  }
}
</style>
