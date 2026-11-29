<script setup lang="ts">
import { messages } from '../i18n'
import UiButton from '../ui/UiButton.vue'
</script>

<template>
  <header class="app-header">
    <div class="app-header__title">{{ messages.shell.title }}</div>
    <div class="app-header__actions">
      <UiButton class="app-header__project-picker" variant="secondary" aria-disabled="true">
        {{ messages.shell.allProjects }}
      </UiButton>
      <span class="app-header__avatar">{{ messages.shell.avatar }}</span>
    </div>
  </header>
</template>

<style>
.app-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-4);
  min-height: 4.6875rem;
  padding: var(--space-3) clamp(1.25rem, 4.45vw, 4.375rem) var(--space-3) var(--space-5);
  border-bottom: 1px solid var(--color-border);
  background-color: var(--color-header);
}

.app-header__title {
  font-size: 1.375rem;
  font-weight: 750;
  line-height: 1.25;
  letter-spacing: -0.025em;
}

.app-header__actions {
  display: flex;
  align-items: center;
  gap: var(--space-5);
}

.app-header__project-picker {
  padding: var(--space-2) var(--space-4);
  border-radius: 0.25rem;
  font-size: 1rem;
  line-height: 1.3;
}

.app-header__avatar {
  display: grid;
  flex: 0 0 2.5rem;
  place-items: center;
  width: 2.5rem;
  height: 2.5rem;
  border-radius: 50%;
  background-color: var(--color-avatar);
  font-weight: 750;
}

@media (max-width: 48rem) {
  .app-header {
    flex-wrap: wrap;
  }
}
</style>
