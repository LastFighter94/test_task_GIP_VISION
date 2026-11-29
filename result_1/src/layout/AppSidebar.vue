<script setup lang="ts">
import { messages } from '../i18n'

const emit = defineEmits<{ selectProject: [] }>()
</script>

<template>
  <aside class="app-sidebar">
    <div class="app-sidebar__brand">{{ messages.shell.brand }}</div>
    <nav class="app-sidebar__navigation" :aria-label="messages.shell.navigationLabel">
      <button type="button" class="app-sidebar__item" @click="emit('selectProject')">
        {{ messages.shell.selectProject }}
      </button>
    </nav>
  </aside>
</template>

<style>
.app-sidebar {
  background-color: var(--color-sidebar);
  color: var(--color-on-sidebar);
}

.app-sidebar__brand {
  display: flex;
  align-items: center;
  min-height: 5.9375rem;
  padding: var(--space-4);
  border-bottom: 1px solid var(--color-sidebar-divider);
  font-size: 2rem;
  font-weight: 750;
  line-height: 1.15;
  letter-spacing: -0.045em;
}

.app-sidebar__navigation {
  padding: var(--space-6) 1.875rem;
}

.app-sidebar__item {
  display: inline-block;
  padding: 0.375rem 0;
  border: 0;
  background: none;
  color: inherit;
  font-size: 1.0625rem;
  font-weight: 700;
  text-align: start;
  cursor: pointer;
}

.app-sidebar__item:hover {
  text-decoration: underline;
}

.app-sidebar__item:focus-visible {
  outline-color: var(--color-focus-on-sidebar);
}

@media (max-width: 48rem) {
  .app-sidebar {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
  }

  .app-sidebar__brand {
    min-height: auto;
    border-bottom: 0;
    font-size: 1.5rem;
  }

  .app-sidebar__navigation {
    padding: var(--space-3) var(--space-4);
  }
}
</style>
