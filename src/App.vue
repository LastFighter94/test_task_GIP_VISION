<script setup lang="ts">
import { nextTick, useTemplateRef } from 'vue'
import { useProjectCreation } from './features/projects/useProjectCreation'
import AppLayout from './layout/AppLayout.vue'
import CreateProjectScreen from './screens/CreateProjectScreen.vue'
import FirstEntryScreen from './screens/FirstEntryScreen.vue'
import ProjectDetailsScreen from './screens/ProjectDetailsScreen.vue'

const { screen, currentProject, openCreateProject, cancelCreateProject, createProject } =
  useProjectCreation()
const firstEntry = useTemplateRef('firstEntry')

function submitCreation(name: string, showNameRequired: () => void) {
  if (createProject(name) === 'name-required') showNameRequired()
}

async function cancelCreation() {
  cancelCreateProject()
  await nextTick()
  firstEntry.value?.focusCreate()
}
</script>

<template>
  <AppLayout>
    <FirstEntryScreen
      v-if="screen.kind === 'first-entry'"
      ref="firstEntry"
      @create="openCreateProject"
    />
    <CreateProjectScreen
      v-else-if="screen.kind === 'create-project'"
      @submit="submitCreation"
      @cancel="cancelCreation"
    />
    <ProjectDetailsScreen v-else-if="currentProject" :name="currentProject.name" />
  </AppLayout>
</template>
