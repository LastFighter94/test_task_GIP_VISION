<script setup lang="ts">
import { onMounted, useTemplateRef } from 'vue'
import type { Project } from '../features/projects/types'
import { messages } from '../i18n'

defineProps<{ project: Project; backLabel: string }>()
const emit = defineEmits<{ back: [] }>()
const heading = useTemplateRef<HTMLHeadingElement>('heading')
onMounted(() => heading.value?.focus())
</script>

<template>
  <div class="project-details">
    <button type="button" class="project-details__back" @click="emit('back')">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
      >
        <path d="M21 12H4m7-7-7 7 7 7" />
      </svg>
      {{ backLabel }}
    </button>
    <div class="project-details__heading">
      <h1 ref="heading" class="screen-title project-details__title" tabindex="-1">{{ project.name }}</h1>
      <span v-if="project.kind === 'example'" class="project-details__badge">{{ messages.projectDetails.publicExample }}</span>
    </div>

    <section class="project-details__documents" aria-labelledby="project-documents-title">
      <h2 id="project-documents-title" class="project-details__section-title">
        {{ messages.projectDetails.documents }}
      </h2>
      <div v-if="project.kind === 'example' && project.document" class="project-details__document">
        <span class="project-details__pdf" aria-hidden="true">
          <svg viewBox="0 0 40 48" fill="none" stroke="currentColor" stroke-width="1.5">
            <path d="M5 44V4a2 2 0 0 1 2-2h19l9 9v33a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2ZM26 2v9h9" />
          </svg>
          <span class="project-details__pdf-label">{{ messages.projectDetails.pdf }}</span>
        </span>
        <span>{{ project.document }}</span>
      </div>
      <div v-else class="project-details__empty">
        <div class="project-details__illustration" aria-hidden="true">
          <svg
            viewBox="0 0 120 100"
            fill="none"
            stroke="currentColor"
            stroke-width="3"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path d="M17 3h17c5 0 8 2 11 6l4 6c2 3 5 4 9 4h43a16 16 0 0 1 16 16v44a16 16 0 0 1-16 16H17A14 14 0 0 1 3 81V17A14 14 0 0 1 17 3Z" />
          </svg>
        </div>
        <p class="project-details__empty-title">{{ messages.projectDetails.emptyTitle }}</p>
        <p class="project-details__empty-description">{{ messages.projectDetails.emptyDescription }}</p>
      </div>
    </section>
  </div>
</template>

<style>
.project-details {
  margin-top: -1rem;
}

.project-details__back {
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
  padding: 0;
  border: 0;
  background: none;
  color: var(--color-link);
  font-size: 1.1875rem;
  font-weight: 600;
  cursor: pointer;
}

.project-details__back:hover {
  text-decoration: underline;
}

.project-details__back svg {
  width: 1.25rem;
  height: 1.25rem;
}

.project-details__heading {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-4) var(--space-6);
  margin-top: var(--space-4);
}

.project-details__title {
  min-width: 0;
  overflow-wrap: anywhere;
}

.project-details__title:focus {
  outline: none;
}

.project-details__badge {
  padding: 0.3125rem var(--space-3);
  border-radius: var(--radius-control);
  background: var(--color-avatar);
  color: var(--color-text-secondary);
  font-weight: 700;
}

.project-details__documents {
  margin-top: 2.875rem;
}

.project-details__section-title {
  margin: 0 0 1.75rem;
  font-size: clamp(1.5rem, 2vw, 2rem);
  font-weight: 750;
  line-height: 1.2;
  letter-spacing: -0.025em;
}

.project-details__document {
  display: flex;
  align-items: center;
  gap: var(--space-5);
  padding: var(--space-4) var(--space-6);
  min-height: 5.5rem;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-panel);
  background: var(--color-surface);
  font-size: 1.25rem;
  font-weight: 700;
  overflow-wrap: anywhere;
}

.project-details__pdf {
  position: relative;
  display: grid;
  flex: 0 0 2.5rem;
  color: var(--color-text-secondary);
}

.project-details__pdf-label {
  position: absolute;
  inset: auto 0 var(--space-2);
  border-radius: 0.125rem;
  background: var(--color-pdf-label);
  color: var(--color-on-pdf-label);
  font-size: 0.75rem;
  text-align: center;
}

.project-details__empty {
  display: grid;
  justify-items: center;
  align-content: center;
  min-height: clamp(20rem, 30.3vw, 30rem);
  padding: var(--space-8) var(--space-4);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-panel);
  background-color: var(--color-surface);
  text-align: center;
}

.project-details__illustration {
  display: grid;
  place-items: center;
  width: clamp(8rem, 14.7vw, 14.5rem);
  aspect-ratio: 1;
  border-radius: 50%;
  background-color: var(--color-empty-icon-background);
  color: var(--color-action-primary);
}

.project-details__illustration svg {
  width: 53%;
}

.project-details__empty-title {
  margin: var(--space-4) 0 0;
  font-size: clamp(1.5rem, 2.125vw, 2.125rem);
  font-weight: 750;
  line-height: 1.25;
  letter-spacing: -0.025em;
}

.project-details__empty-description {
  margin: var(--space-3) 0 0;
  color: var(--color-text-secondary);
  font-size: clamp(1.0625rem, 1.52vw, 1.5rem);
}

@media (max-width: 48rem) {
  .project-details {
    margin-top: 0;
  }

  .project-details__documents {
    margin-top: var(--space-8);
  }

  .project-details__section-title {
    margin-bottom: var(--space-4);
  }
}
</style>
