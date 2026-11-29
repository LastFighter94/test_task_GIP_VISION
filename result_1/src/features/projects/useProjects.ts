import { computed, onMounted, onUnmounted, readonly, ref } from 'vue'
import { publicExamples } from './publicExamples'
import type { OwnProject, Project } from './types'

type ProjectScreen =
  | { kind: 'list' }
  | { kind: 'create-project' }
  | { kind: 'project'; projectId: string; origin?: { scrollY: number } }

export function useProjects() {
  const screen = ref<ProjectScreen>({ kind: 'list' })
  const projects = ref<OwnProject[]>([])
  const session = Math.random().toString(36).slice(2)
  let nextProjectId = 1
  let goingBack = false
  let useBrowserHistory = false
  function findProject(projectId: string): Project | undefined {
    return projects.value.find(project => project.id === projectId)
      ?? publicExamples.find(project => project.id === projectId)
  }

  const currentProject = computed(() => {
    const activeScreen = screen.value
    if (activeScreen.kind === 'project') {
      return findProject(activeScreen.projectId)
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

  function readHistoryScreen(state: unknown): ProjectScreen | undefined {
    if (!state || typeof state !== 'object' || !('gipVisionProjects' in state)) return
    const entry = state.gipVisionProjects
    if (!entry || typeof entry !== 'object' || !('session' in entry) || entry.session !== session
      || !('screen' in entry)) return

    const saved = entry.screen
    if (!saved || typeof saved !== 'object' || !('kind' in saved)) return
    if (saved.kind === 'list' || saved.kind === 'create-project') return { kind: saved.kind }
    if (saved.kind !== 'project' || !('projectId' in saved)
      || typeof saved.projectId !== 'string' || !findProject(saved.projectId)) return

    const origin = 'origin' in saved ? saved.origin : undefined
    if (origin && typeof origin === 'object' && 'scrollY' in origin
      && typeof origin.scrollY === 'number' && Number.isFinite(origin.scrollY)) {
      return { kind: 'project', projectId: saved.projectId, origin: { scrollY: origin.scrollY } }
    }
    return { kind: 'project', projectId: saved.projectId }
  }

  function restoreScreen(event: PopStateEvent) {
    goingBack = false
    screen.value = readHistoryScreen(event.state) ?? { kind: 'list' }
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
    if (goingBack || screen.value.kind !== 'list' || !findProject(projectId)) return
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

    const project: OwnProject = { id: `project-${nextProjectId}`, kind: 'own', name: projectName }
    nextProjectId += 1
    projects.value.push(project)
    // Back from the new project should reach the list, skipping the completed form.
    navigate({ kind: 'project', projectId: project.id }, 'replaceState')
  }

  return {
    screen: readonly(screen),
    projects: readonly(projects),
    currentProject,
    openCreateProject,
    openProject,
    goBack,
    createProject,
  }
}
