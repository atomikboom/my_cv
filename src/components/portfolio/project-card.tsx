import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { Project } from "@/types/project"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

interface ProjectCardProps {
  project: Project
  className?: string
}

export function ProjectCard({ project, className }: ProjectCardProps) {
  return (
    <Link
      href={`/work/${project.slug}`}
      className={cn(
        "group block rounded-lg border border-border bg-card p-6 hover:border-primary/45 transition-colors",
        className
      )}
    >
      <div className="flex flex-wrap items-center gap-2 mb-4">
        <Badge variant="secondary">{project.year}</Badge>
        <Badge variant="outline">{project.area}</Badge>
        <Badge variant="outline">{project.type}</Badge>
      </div>

      <div className="flex items-start justify-between gap-4">
        <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors">{project.title}</h3>
        <ArrowUpRight className="w-4 h-4 mt-1 text-muted-foreground group-hover:text-primary transition-colors" />
      </div>

      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{project.summary}</p>

      <div className="mt-4 flex flex-wrap gap-2">
        {project.tags.slice(0, 3).map((tag) => (
          <span key={tag} className="text-xs text-muted-foreground font-mono">
            #{tag.replace(/\s+/g, "-").toLowerCase()}
          </span>
        ))}
      </div>
    </Link>
  )
}
