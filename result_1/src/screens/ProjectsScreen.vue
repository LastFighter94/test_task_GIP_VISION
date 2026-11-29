<script setup lang="ts">
import { onMounted, useTemplateRef } from 'vue'
import { messages } from '../i18n'
import UiActionRow from '../ui/UiActionRow.vue'
import UiButton from '../ui/UiButton.vue'
import { publicExamples } from '../features/projects/publicExamples'
import type { Project } from '../features/projects/useProjects'

const props = defineProps<{ projects: readonly Project[] }>()
const heading = useTemplateRef<HTMLHeadingElement>('heading')
onMounted(() => {
  if (props.projects.length) heading.value?.focus()
})

const emit = defineEmits<{ create: []; open: [projectId: string] }>()
const createButton = useTemplateRef('createButton')

defineExpose({
  focusCreate: () => createButton.value?.focus(),
})
</script>

<template>
  <div class="projects-screen">
    <section :class="projects.length ? 'projects-screen__own' : 'projects-screen__intro'" aria-labelledby="projects-screen-title">
      <h1 id="projects-screen-title" ref="heading" class="screen-title projects-screen__title" tabindex="-1">
        {{ projects.length ? messages.projects.title : messages.firstEntry.title }}
      </h1>
      <p v-if="!projects.length" class="projects-screen__description">{{ messages.firstEntry.description }}</p>
      <UiButton ref="createButton" class="projects-screen__create focus-ring" @click="emit('create')">
        {{ messages.projects.create }}
      </UiButton>

      <ul v-if="projects.length" class="projects-screen__list projects-screen__list--own">
        <li v-for="project in projects" :key="project.id">
          <UiActionRow :id="project.id" class="focus-ring" :label="project.name" size="large" @click="emit('open', project.id)" />
        </li>
      </ul>
    </section>

    <section class="projects-screen__examples" aria-labelledby="projects-screen-examples">
      <h2 id="projects-screen-examples" class="projects-screen__subtitle">{{ messages.firstEntry.examples }}</h2>
      <ul class="projects-screen__list">
        <li v-for="example in publicExamples" :key="example.id">
          <UiActionRow :id="example.id" class="focus-ring" :label="example.name" @click="emit('open', example.id)" />
        </li>
      </ul>
    </section>
  </div>
</template>

<style>
.projects-screen__intro {
  padding: clamp(1.25rem, 2.8vw, var(--space-11)) clamp(1.25rem, 2.8vw, var(--space-11)) 2.125rem;
  border-radius: var(--radius-panel);
  background-color: var(--color-intro);
}

.projects-screen__own {
  padding-top: var(--space-4);
}

.projects-screen__title:focus {
  outline: none;
}

.projects-screen__description {
  margin: var(--space-4) 0 0;
  color: var(--color-text-secondary);
  font-size: clamp(1.125rem, 1.53vw, 1.525rem);
  line-height: 1.35;
}

.projects-screen__create {
  margin-top: 2.1875rem;
}

.projects-screen__examples {
  margin-top: 2.3125rem;
}

.projects-screen__subtitle {
  margin: 0;
  font-size: clamp(1.5rem, 2vw, 2rem);
  font-weight: 750;
  line-height: 1.15;
  letter-spacing: -0.035em;
}

.projects-screen__list {
  display: grid;
  gap: 0.5625rem;
  margin: var(--space-5) 0 0;
  padding: 0;
  list-style: none;
}

.projects-screen__list--own {
  gap: var(--space-3);
  margin-top: var(--space-9);
}
</style>
