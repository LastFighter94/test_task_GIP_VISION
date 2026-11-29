<script setup lang="ts">
import { ref } from 'vue'
import { messages } from '../i18n'
import UiActionRow from '../ui/UiActionRow.vue'
import UiButton from '../ui/UiButton.vue'
import { publicExamples } from '../features/projects/publicExamples'

const mobileAppUrl: string = ''
const mobileAppUnavailable = ref(false)
</script>

<template>
  <div class="first-entry">
    <section class="first-entry__intro" aria-labelledby="first-entry-title">
      <h1 id="first-entry-title" class="first-entry__title">{{ messages.firstEntry.title }}</h1>
      <p class="first-entry__description">{{ messages.firstEntry.description }}</p>
      <UiButton class="first-entry__create" aria-disabled="true">
        {{ messages.projects.create }}
      </UiButton>
    </section>

    <section class="first-entry__examples" aria-labelledby="first-entry-examples">
      <h2 id="first-entry-examples" class="first-entry__subtitle">{{ messages.firstEntry.examples }}</h2>
      <ul class="first-entry__list">
        <li v-for="example in publicExamples" :key="example.id">
          <UiActionRow :label="example.name" aria-disabled="true" />
        </li>
      </ul>
    </section>

    <div class="first-entry__mobile">
      <svg
        class="first-entry__phone"
        viewBox="0 0 24 26"
        fill="none"
        stroke="currentColor"
        stroke-width="1.75"
        stroke-linecap="round"
        aria-hidden="true"
      >
        <rect x="4.5" y="1.5" width="14" height="23" rx="2.5" />
        <path d="M11.5 20.5h.01" />
      </svg>
      <div class="first-entry__mobile-copy">
        <span>{{ messages.firstEntry.mobilePrompt }}</span>
        <a v-if="mobileAppUrl" :href="mobileAppUrl" class="first-entry__mobile-action">
          {{ messages.firstEntry.mobileDownload }}
        </a>
        <button
          v-else
          type="button"
          class="first-entry__mobile-action"
          @click="mobileAppUnavailable = true"
        >
          {{ messages.firstEntry.mobileDownload }}
        </button>
      </div>
      <p class="first-entry__mobile-status" role="status">
        {{ mobileAppUnavailable ? messages.firstEntry.mobileUnavailable : '' }}
      </p>
    </div>
  </div>
</template>

<style>
.first-entry__intro {
  padding: clamp(1.25rem, 2.8vw, var(--space-11)) clamp(1.25rem, 2.8vw, var(--space-11)) 2.125rem;
  border-radius: var(--radius-panel);
  background-color: var(--color-intro);
}

.first-entry__title,
.first-entry__subtitle {
  margin: 0;
  line-height: 1.15;
  letter-spacing: -0.035em;
}

.first-entry__title {
  font-size: clamp(2rem, 2.85vw, 2.75rem);
  font-weight: 750;
  letter-spacing: -0.016em;
}

.first-entry__description {
  margin: var(--space-4) 0 0;
  color: var(--color-text-secondary);
  font-size: clamp(1.125rem, 1.53vw, 1.525rem);
  line-height: 1.35;
}

.first-entry__create {
  margin-top: 2.1875rem;
  padding-inline: 2.375rem;
}

.first-entry__examples {
  margin-top: 2.3125rem;
}

.first-entry__subtitle {
  font-size: clamp(1.5rem, 2vw, 2rem);
  font-weight: 750;
}

.first-entry__list {
  display: grid;
  gap: 0.5625rem;
  margin: var(--space-5) 0 0;
  padding: 0;
  list-style: none;
}

.first-entry__mobile {
  display: grid;
  grid-template-columns: 1.5rem minmax(0, 1fr);
  align-items: start;
  column-gap: var(--space-3);
  margin-top: var(--space-9);
  color: var(--color-text-secondary);
  font-size: 1.21875rem;
  line-height: 1.5;
}

.first-entry__phone {
  width: 1.5rem;
  height: 1.625rem;
}

.first-entry__mobile-copy {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 0 var(--space-4);
}

.first-entry__mobile-action {
  padding: 0;
  border: 0;
  border-radius: 0.125rem;
  background: none;
  color: var(--color-link);
  font-weight: 600;
  text-align: start;
  text-decoration: none;
  cursor: pointer;
}

.first-entry__mobile-action:hover {
  text-decoration: underline;
}

.first-entry__mobile-status {
  grid-column: 2;
  margin: 0;
}

.first-entry__mobile-status:not(:empty) {
  margin-top: var(--space-2);
}

@media (max-width: 36rem) {
  .first-entry__create {
    padding-inline: var(--space-5);
  }
}
</style>
