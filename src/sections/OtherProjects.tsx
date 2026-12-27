import { projects } from '../data/projects'
import { AnimatedEmoji } from '../components/AnimatedEmoji'
import { ProjectCard } from '../components/ProjectCard'

// Projects that live on this site, at an address of their own: Flying Colors, for now. The id
// isn't "projects" because the games have that one.
export function OtherProjects() {
  return (
    <section
      id="other-projects"
      aria-labelledby="other-projects-heading"
      className="border-t border-violet-500/20 py-20"
    >
      <h2 id="other-projects-heading" className="heading-fluid font-bold text-slate-100">
        Projects <AnimatedEmoji emoji="🚀" animation="rocket" label="rocket" />
      </h2>
      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects
          .filter((project) => project.sitePath)
          .map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
      </div>
    </section>
  )
}
