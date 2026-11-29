import { computed, readonly, ref } from 'vue'

interface Project {
  id: string
  name: string
}

type ProjectScreen =
  | { kind: 'first-entry' }
  | { kind: 'create-project' }
  | { kind: 'project'; projectId: string }

export function useProjectCreation() {
  const screen = ref<ProjectScreen>({ kind: 'first-entry' })
  const projects = ref<Project[]>([])
  let nextProjectId = 1

  const currentProject = computed(() => {
    const activeScreen = screen.value
    if (activeScreen.kind === 'project') {
      return projects.value.find(project => project.id === activeScreen.projectId)
    }
  })

  function openCreateProject() {
    if (screen.value.kind === 'first-entry') {
      screen.value = { kind: 'create-project' }
    }
  }

  function cancelCreateProject() {
    if (screen.value.kind === 'create-project') {
      screen.value = { kind: 'first-entry' }
    }
  }

  function createProject(name: string): 'name-required' | undefined {
    if (screen.value.kind !== 'create-project') return

    const projectName = name.trim()
    if (!projectName) return 'name-required'

    const project = { id: `project-${nextProjectId}`, name: projectName }
    nextProjectId += 1
    projects.value.push(project)
    screen.value = { kind: 'project', projectId: project.id }
  }

  return {
    screen: readonly(screen),
    currentProject,
    openCreateProject,
    cancelCreateProject,
    createProject,
  }
}
