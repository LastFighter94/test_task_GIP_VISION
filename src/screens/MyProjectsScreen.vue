<script setup lang="ts">
import { onMounted, useTemplateRef } from 'vue'
import type { Project } from '../features/projects/useProjects'
import { messages } from '../i18n'
import UiActionRow from '../ui/UiActionRow.vue'
import UiButton from '../ui/UiButton.vue'

defineProps<{ projects: readonly Project[] }>()
const emit = defineEmits<{ create: []; open: [projectId: string] }>()
const heading = useTemplateRef<HTMLHeadingElement>('heading')
const createButton = useTemplateRef('createButton')

onMounted(() => heading.value?.focus())
defineExpose({
  focusCreate: () => createButton.value?.focus(),
})
</script>

<template>
  <section class="my-projects" aria-labelledby="my-projects-title">
    <h1 id="my-projects-title" ref="heading" class="screen-title my-projects__title" tabindex="-1">
      {{ messages.projects.title }}
    </h1>
    <UiButton ref="createButton" class="my-projects__create focus-ring" @click="emit('create')">
      {{ messages.projects.create }}
    </UiButton>

    <ul class="my-projects__list">
      <li v-for="project in projects" :key="project.id">
        <UiActionRow :id="project.id" class="focus-ring" :label="project.name" size="large" @click="emit('open', project.id)" />
      </li>
    </ul>
  </section>
</template>

<style>
.my-projects {
  padding-top: var(--space-4);
}

.my-projects__title:focus {
  outline: none;
}

.my-projects__create {
  margin-top: var(--space-9);
}

.my-projects__list {
  display: grid;
  gap: var(--space-3);
  margin: var(--space-9) 0 0;
  padding: 0;
  list-style: none;
}
</style>
