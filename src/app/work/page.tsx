"use client"

import * as React from "react"
import { Search, X } from "lucide-react"
import { projectsByRecent } from "@/content/projects"
import { ProjectArea, ProjectType } from "@/types/project"
import { ProjectCard } from "@/components/portfolio/project-card"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const areas: Array<ProjectArea | "Tutti"> = ["Tutti", "Creative", "Performance", "Automation"]
const types: ProjectType[] = [
  "Photography",
  "Video",
  "Social",
  "Landing",
  "Google Ads",
  "Meta Ads",
  "Email Marketing",
  "Python Automation",
  "AI Automation",
]

export default function WorkPage() {
  const [search, setSearch] = React.useState("")
  const [selectedArea, setSelectedArea] = React.useState<ProjectArea | null>(null)
  const [selectedType, setSelectedType] = React.useState<ProjectType | null>(null)

  const filteredProjects = projectsByRecent.filter((project) => {
    const query = search.trim().toLowerCase()
    const matchesSearch =
      query.length === 0 ||
      project.title.toLowerCase().includes(query) ||
      project.stack.some((item) => item.toLowerCase().includes(query))

    const matchesArea = selectedArea ? project.area === selectedArea : true
    const matchesType = selectedType ? project.type === selectedType : true

    return matchesSearch && matchesArea && matchesType
  })

  return (
    <div className="container py-14 md:py-20">
      <p className="section-title">Lavori</p>
      <h1 className="mt-4 text-4xl md:text-5xl font-bold tracking-tight">Tutti i progetti</h1>
      <p className="mt-3 text-muted-foreground">Filtra per area, tipologia o tecnologia.</p>

      <div className="mt-8 space-y-4 rounded-lg border border-border bg-card p-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Cerca progetti..."
            className="w-full h-10 pl-10 pr-3 rounded-md border border-input bg-background text-sm outline-none focus:ring-2 focus:ring-ring/40"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {areas.map((area) => {
            const active = area === "Tutti" ? selectedArea === null : selectedArea === area
            return (
              <button
                key={area}
                type="button"
                onClick={() => setSelectedArea(area === "Tutti" ? null : area)}
                className={cn(
                  "px-3 py-1.5 rounded-md text-xs border",
                  active ? "bg-primary text-primary-foreground border-primary" : "bg-background text-foreground border-border"
                )}
              >
                {area}
              </button>
            )
          })}
        </div>

        <div className="flex flex-wrap gap-2">
          {types.map((type) => {
            const active = selectedType === type
            return (
              <button
                key={type}
                type="button"
                onClick={() => setSelectedType(active ? null : type)}
                className={cn(
                  "px-3 py-1.5 rounded-md text-xs border",
                  active ? "bg-secondary text-secondary-foreground border-border" : "bg-background text-foreground border-border"
                )}
              >
                {type}
              </button>
            )
          })}

          {(selectedArea || selectedType || search) && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setSearch("")
                setSelectedArea(null)
                setSelectedType(null)
              }}
            >
              <X className="w-4 h-4 mr-1" /> Azzera
            </Button>
          )}
        </div>
      </div>

      {filteredProjects.length > 0 ? (
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-5">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      ) : (
        <div className="mt-8 rounded-lg border border-border p-10 text-center text-muted-foreground">Nessun risultato trovato.</div>
      )}
    </div>
  )
}
