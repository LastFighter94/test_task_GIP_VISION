<script setup lang="ts">
import AppHeader from './AppHeader.vue'
import AppSidebar from './AppSidebar.vue'
</script>

<template>
  <div class="cabinet">
    <AppSidebar />

    <div>
      <AppHeader />

      <main id="projects" class="cabinet__content" tabindex="-1">
        <slot />
      </main>
    </div>
  </div>
</template>

<style>
.cabinet {
  display: grid;
  grid-template-columns: clamp(12rem, 19.35vw, 19.125rem) minmax(0, 1fr);
  min-height: 100vh;
}

.cabinet__content {
  padding: 3.375rem clamp(1.25rem, 3.25vw, 3.25rem) var(--space-11)
    clamp(1.25rem, 3vw, 3rem);
}

@media (max-width: 48rem) {
  .cabinet {
    grid-template-columns: minmax(0, 1fr);
  }

  .cabinet__content {
    padding-top: var(--space-8);
  }
}
</style>
