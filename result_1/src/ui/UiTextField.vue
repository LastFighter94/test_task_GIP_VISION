<script setup lang="ts">
import { computed, useTemplateRef } from 'vue'

defineOptions({ inheritAttrs: false })
const { id, label, error, ariaDescribedby } = defineProps<{
  id: string
  label: string
  error?: string
  ariaDescribedby?: string
}>()

const model = defineModel<string>({ required: true })
const input = useTemplateRef<HTMLInputElement>('input')
const descriptionIds = computed(() =>
  [ariaDescribedby, error ? `${id}-error` : undefined].filter(Boolean).join(' ') || undefined,
)

defineExpose({
  focus: () => input.value?.focus(),
})
</script>

<template>
  <div class="ui-text-field">
    <label :for="id" class="ui-text-field__label">{{ label }}</label>
    <input
      v-bind="$attrs"
      :id="id"
      ref="input"
      v-model="model"
      class="ui-text-field__input"
      :aria-invalid="error ? true : undefined"
      :aria-describedby="descriptionIds"
    >
    <p :id="`${id}-error`" class="ui-text-field__error" aria-live="polite">{{ error }}</p>
  </div>
</template>

<style>
.ui-text-field__label {
  display: block;
  color: var(--color-text-secondary);
  font-size: 1.25rem;
  font-weight: 600;
}

.ui-text-field__input {
  display: block;
  width: 100%;
  margin-top: var(--space-3);
  padding: 0.78125rem var(--space-4);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-control);
  background-color: var(--color-surface);
  color: var(--color-text);
  font: inherit;
  font-size: 1.375rem;
  line-height: 1.45;
}

.ui-text-field__input[aria-invalid="true"] {
  border-color: var(--color-error);
}

.ui-text-field__input:focus {
  outline: 2px solid var(--color-focus);
  outline-offset: -1px;
}

.ui-text-field__error {
  margin: 0;
  color: var(--color-error);
}

.ui-text-field__error:not(:empty) {
  margin-top: var(--space-2);
}
</style>
