<script setup lang="ts">
import { computed, nextTick, useTemplateRef, watch } from 'vue'
import { useProjects } from './features/projects/useProjects'
import AppLayout from './layout/AppLayout.vue'
import CreateProjectScreen from './screens/CreateProjectScreen.vue'
import FirstEntryScreen from './screens/FirstEntryScreen.vue'
import MyProjectsScreen from './screens/MyProjectsScreen.vue'
import ProjectDetailsScreen from './screens/ProjectDetailsScreen.vue'

const {
  screen, projects, availableProjects, currentProject, currentExample,
  openCreateProject, openProject, returnToList, createProject,
} = useProjects()
const exampleDocumentName = computed<string | undefined>(() => currentExample.value?.document)
const firstEntry = useTemplateRef('firstEntry')
const myProjects = useTemplateRef('myProjects')

function submitCreation(name: string, showNameRequired: () => void) {
  if (createProject(name) === 'name-required') showNameRequired()
}

watch(screen, async (current, previous) => {
  const picker = document.getElementById('project-picker')
  if (current.kind !== 'list') {
    picker?.hidePopover()
    return
  }

  await nextTick()
  if (previous.kind === 'create-project') {
    const listScreen = myProjects.value ?? firstEntry.value
    listScreen?.focusCreate()
  } else if (previous.kind === 'project' && previous.origin) {
    const { scrollY, picker: fromPicker } = previous.origin
    const rowId = fromPicker ? `picker-${previous.projectId}` : previous.projectId
    requestAnimationFrame(() => {
      if (screen.value.kind !== 'list') return
      if (fromPicker) picker?.showPopover()
      document.getElementById(rowId)?.focus({ preventScroll: true })
      window.scrollTo(0, scrollY)
    })
  }
})
</script>

<template>
  <AppLayout
    :projects="availableProjects"
    @select-project="returnToList"
    @open-project="openProject($event, true)"
  >
    <template v-if="screen.kind === 'list'">
      <MyProjectsScreen
        v-if="projects.length"
        ref="myProjects"
        :projects="projects"
        @create="openCreateProject"
        @open="openProject"
      />
      <FirstEntryScreen v-else ref="firstEntry" @create="openCreateProject" @open="openProject" />
    </template>
    <CreateProjectScreen
      v-else-if="screen.kind === 'create-project'"
      @submit="submitCreation"
      @cancel="returnToList"
    />
    <ProjectDetailsScreen
      v-else-if="currentProject"
      :key="currentProject.id"
      :name="currentProject.name"
      :is-example="Boolean(currentExample)"
      :document-name="exampleDocumentName"
      @back="returnToList"
    />
  </AppLayout>
</template>
