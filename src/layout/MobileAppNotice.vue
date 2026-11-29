<script setup lang="ts">
import { ref } from 'vue'
import { messages } from '../i18n'

const mobileAppUrl: string = ''
const mobileAppUnavailable = ref(false)
</script>

<template>
  <div class="mobile-app">
    <svg
      class="mobile-app__phone"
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
    <div class="mobile-app__copy">
      <span>{{ messages.mobileApp.prompt }}</span>
      <a v-if="mobileAppUrl" :href="mobileAppUrl" class="mobile-app__action">
        {{ messages.mobileApp.download }}
      </a>
      <button
        v-else
        type="button"
        class="mobile-app__action"
        @click="mobileAppUnavailable = true"
      >
        {{ messages.mobileApp.download }}
      </button>
    </div>
    <p class="mobile-app__status" role="status">
      {{ mobileAppUnavailable ? messages.mobileApp.unavailable : '' }}
    </p>
  </div>
</template>

<style>
.mobile-app {
  display: grid;
  grid-template-columns: 1.5rem minmax(0, 1fr);
  align-items: start;
  column-gap: var(--space-3);
  margin-top: var(--space-9);
  color: var(--color-text-secondary);
  font-size: 1.21875rem;
  line-height: 1.5;
}

.mobile-app__phone {
  width: 1.5rem;
  height: 1.625rem;
}

.mobile-app__copy {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 0 var(--space-4);
}

.mobile-app__action {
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

.mobile-app__action:hover {
  text-decoration: underline;
}

.mobile-app__status {
  grid-column: 2;
  margin: 0;
}

.mobile-app__status:not(:empty) {
  margin-top: var(--space-2);
}
</style>
