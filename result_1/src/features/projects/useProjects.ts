import { computed, onMounted, onUnmounted, readonly, ref } from 'vue'
import { publicExamples } from './publicExamples'

export interface Project {
  id: string
  name: string
}

type ProjectScreen =
  | { kind: 'list' }
  | { kind: 'create-project' }
  | { kind: 'project'; projectId: string; origin?: { scrollY: number } }

export function useProjects() {
  const screen = ref<ProjectScreen>({ kind: 'list' })
  const projects = ref<Project[]>([])
  const session = Math.random().toString(36).slice(2)
  let nextProjectId = 1
  let goingBack = false
  let useBrowserHistory = false
  const availableProjects = computed(() => [...projects.value, ...publicExamples])
  const currentExample = computed(() => {
    const activeScreen = screen.value
    if (activeScreen.kind === 'project') {
      return publicExamples.find(project => project.id === activeScreen.projectId)
    }
  })

  const currentProject = computed(() => {
    const activeScreen = screen.value
    if (activeScreen.kind === 'project') {
      return availableProjects.value.find(project => project.id === activeScreen.projectId)
    }
  })

  function navigate(next: ProjectScreen, method: 'pushState' | 'replaceState') {
    if (useBrowserHistory) {
      window.history[method]({
        ...window.history.state,
        gipVisionProjects: { session, screen: next },
      }, '')
    }
    screen.value = next
  }

  function restoreScreen(event: PopStateEvent) {
    const entry = event.state?.gipVisionProjects as
      | { session: string; screen: ProjectScreen }
      | undefined
    goingBack = false
    screen.value = entry?.session === session ? entry.screen : { kind: 'list' }
  }

  onMounted(() => {
    // Preview navigation must stay inside the Playground iframe.
    useBrowserHistory = window.self === window.top
    if (!useBrowserHistory) return
    navigate({ kind: 'list' }, 'replaceState')
    window.addEventListener('popstate', restoreScreen)
  })

  onUnmounted(() => window.removeEventListener('popstate', restoreScreen))

  function openCreateProject() {
    if (screen.value.kind === 'list') navigate({ kind: 'create-project' }, 'pushState')
  }

  function openProject(projectId: string) {
    if (goingBack || screen.value.kind !== 'list'
      || !availableProjects.value.some(project => project.id === projectId)) {
      return
    }
    navigate({
      kind: 'project',
      projectId,
      origin: { scrollY: window.scrollY },
    }, 'pushState')
  }

  function goBack() {
    if (screen.value.kind === 'list' || goingBack) return
    if (!useBrowserHistory) {
      screen.value = { kind: 'list' }
      return
    }
    goingBack = true
    window.history.back()
  }

  function createProject(name: string): 'name-required' | undefined {
    if (screen.value.kind !== 'create-project' || goingBack) return

    const projectName = name.trim()
    if (!projectName) return 'name-required'

    const project = { id: `project-${nextProjectId}`, name: projectName }
    nextProjectId += 1
    projects.value.push(project)
    // Back from the new project should reach the list, skipping the completed form.
    navigate({ kind: 'project', projectId: project.id }, 'replaceState')
  }

  return {
    screen: readonly(screen),
    projects: readonly(projects),
    currentProject,
    currentExample,
    openCreateProject,
    openProject,
    goBack,
    createProject,
  }
}
