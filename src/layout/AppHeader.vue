<script setup lang="ts">
import { messages } from '../i18n'
import type { Project } from '../features/projects/useProjects'
import UiActionRow from '../ui/UiActionRow.vue'
import UiButton from '../ui/UiButton.vue'

defineProps<{ projects: readonly Project[] }>()
const emit = defineEmits<{ openProject: [projectId: string] }>()
</script>

<template>
  <header class="app-header">
    <div class="app-header__title">{{ messages.shell.title }}</div>
    <div class="app-header__actions">
      <UiButton variant="secondary" size="compact" popovertarget="project-picker">
        {{ messages.shell.allProjects }}
      </UiButton>
      <div id="project-picker" popover="auto" class="app-header__picker">
        <ul class="app-header__project-list" :aria-label="messages.shell.allProjects">
          <li v-for="project in projects" :key="project.id">
            <UiActionRow :id="`picker-${project.id}`" class="focus-ring" :label="project.name" @click="emit('openProject', project.id)" />
          </li>
        </ul>
      </div>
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

.app-header__picker {
  inset: 4.25rem clamp(1rem, 4.45vw, 4.375rem) auto auto;
  width: min(25rem, calc(100% - 2rem));
  max-height: calc(100dvh - 5.25rem);
  margin: 0;
  padding: var(--space-3);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-panel);
  background: var(--color-surface);
}

.app-header__project-list {
  display: grid;
  gap: var(--space-2);
  margin: 0;
  padding: 0;
  list-style: none;
}

@media (max-width: 48rem) {
  .app-header {
    flex-wrap: wrap;
  }

  .app-header__picker {
    inset-block-start: 7.75rem;
    max-height: calc(100dvh - 8.75rem);
  }
}
</style>
