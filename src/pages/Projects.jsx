import ProjectsGrid from '@/components/projects/ProjectsGrid'
import { useProjects } from '@/hooks/useProjects'

export default function Projects() {
  const { projects, loading, error } = useProjects()

  return (
    <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6 md:py-20">
      <div className="mb-8 max-w-2xl space-y-4 md:mb-12">
        <p className="eyebrow">
          Portfólio
        </p>

        <h1 className="text-4xl font-bold tracking-tighter md:text-6xl">
          Meus <span className="text-brand">projetos</span>
        </h1>

        <p className="text-base leading-relaxed text-muted-foreground md:text-lg">
          Conheça o que estou construindo e as tecnologias
          utilizadas em cada projeto.
        </p>
      </div>

      <ProjectsGrid
        projects={projects}
        loading={loading}
        error={error}
      />
    </main>
  )
}