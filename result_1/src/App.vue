<script setup lang="ts">
import { nextTick, useTemplateRef, watch } from 'vue'
import { useProjects } from './features/projects/useProjects'
import { messages } from './i18n'
import AppLayout from './layout/AppLayout.vue'
import CreateProjectScreen from './screens/CreateProjectScreen.vue'
import ProjectsScreen from './screens/ProjectsScreen.vue'
import ProjectDetailsScreen from './screens/ProjectDetailsScreen.vue'
import './styles/theme.css'

const {
  screen, projects, currentProject,
  openCreateProject, openProject, goBack, createProject,
} = useProjects()
const projectsScreen = useTemplateRef('projectsScreen')

function submitCreation(name: string, showNameRequired: () => void) {
  if (createProject(name) === 'name-required') showNameRequired()
}

watch(screen, async (current, previous) => {
  if (current.kind !== 'list') return

  await nextTick()
  if (previous.kind === 'create-project') {
    projectsScreen.value?.focusCreate()
  } else if (previous.kind === 'project' && previous.origin) {
    const { scrollY } = previous.origin
    requestAnimationFrame(() => {
      if (screen.value.kind !== 'list') return
      document.getElementById(previous.projectId)?.focus({ preventScroll: true })
      window.scrollTo(0, scrollY)
    })
  }
})
</script>

<template>
  <AppLayout @select-project="goBack">
    <ProjectsScreen
      v-if="screen.kind === 'list'"
      ref="projectsScreen"
      :projects="projects"
      @create="openCreateProject"
      @open="openProject"
    />
    <CreateProjectScreen
      v-else-if="screen.kind === 'create-project'"
      @submit="submitCreation"
      @cancel="goBack"
    />
    <ProjectDetailsScreen
      v-else-if="currentProject"
      :key="currentProject.id"
      :project="currentProject"
      :back-label="currentProject.kind === 'example' && !projects.length
        ? messages.projectDetails.backToExamples
        : messages.projectDetails.backToProjects"
      @back="goBack"
    />
  </AppLayout>
</template>
