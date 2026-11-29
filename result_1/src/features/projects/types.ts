interface ProjectIdentity {
  readonly id: string
  readonly name: string
}

export type OwnProject = ProjectIdentity & { readonly kind: 'own' }
export type PublicExample = ProjectIdentity & { readonly kind: 'example'; readonly document?: string }
export type Project = OwnProject | PublicExample
