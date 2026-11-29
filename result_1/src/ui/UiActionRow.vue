<script setup lang="ts">
defineProps<{
  label: string
  href?: string
  description?: string
  size?: 'large'
}>()
</script>

<template>
  <component
    :is="href ? 'a' : 'button'"
    :href="href"
    :type="href ? undefined : 'button'"
    class="ui-action-row"
    :class="{ 'ui-action-row--large': size === 'large' }"
  >
    <span class="ui-action-row__text">
      <span class="ui-action-row__label">{{ label }}</span>
      <span v-if="description" class="ui-action-row__description">{{ description }}</span>
    </span>
    <svg
      class="ui-action-row__arrow"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      <path d="M3 12h17m-7-7 7 7-7 7" />
    </svg>
  </component>
</template>

<style>
.ui-action-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-4);
  width: 100%;
  padding: var(--space-3) var(--space-5);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-control);
  background-color: var(--color-surface);
  color: var(--color-text);
  text-align: start;
  text-decoration: none;
}

.ui-action-row:not([aria-disabled="true"]):hover {
  background-color: var(--color-intro);
  cursor: pointer;
}

.ui-action-row--large {
  padding: 1.3125rem 1.5625rem;
}

.ui-action-row__text {
  min-width: 0;
  overflow-wrap: anywhere;
}

.ui-action-row__label {
  display: block;
  font-size: 1.375rem;
  font-weight: 700;
  line-height: 1.25;
}

.ui-action-row__description {
  display: block;
  color: var(--color-text-secondary);
}

.ui-action-row__arrow {
  flex: 0 0 1.5rem;
  width: 1.5rem;
  height: 1.5rem;
  color: var(--color-link);
}
</style>
