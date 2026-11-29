<script setup lang="ts">
import { onMounted, useTemplateRef } from 'vue'
import { messages } from '../i18n'

defineProps<{ name: string }>()
const heading = useTemplateRef<HTMLHeadingElement>('heading')
onMounted(() => heading.value?.focus())
</script>

<template>
  <div class="project-details">
    <button type="button" class="project-details__back" aria-disabled="true">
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
      {{ messages.projectDetails.backToProjects }}
    </button>
    <h1 ref="heading" class="screen-title project-details__title" tabindex="-1">{{ name }}</h1>

    <section class="project-details__documents" aria-labelledby="project-documents-title">
      <h2 id="project-documents-title" class="project-details__section-title">
        {{ messages.projectDetails.documents }}
      </h2>
      <div class="project-details__empty">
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
}

.project-details__back svg {
  width: 1.25rem;
  height: 1.25rem;
}

.project-details__title {
  margin-block-start: var(--space-4);
  overflow-wrap: anywhere;
}

.project-details__title:focus {
  outline: none;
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
