import * as React from "react"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react"
import { projectsByRecent } from "@/content/projects"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

interface ProjectPageProps {
  params: Promise<{ slug: string }>
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params
  const projectIndex = projectsByRecent.findIndex((item) => item.slug === slug)
  const project = projectsByRecent[projectIndex]

  if (!project) notFound()

  const nextProject = projectsByRecent[(projectIndex + 1) % projectsByRecent.length]
  const liveLink = project.publicLinks?.[0]

  let Content: React.ComponentType | null = null
  try {
    const mdxFile = await import(`@/content/projects/case-studies/${slug}.mdx`)
    Content = mdxFile.default
  } catch {
    Content = null
  }

  return (
    <article className="container py-14 md:py-20">
      <Link href="/work" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary">
        <ArrowLeft className="w-4 h-4" /> Torna ai progetti
      </Link>

      <header className="mt-7 space-y-4">
        <div className="flex flex-wrap gap-2">
          <Badge>{project.area}</Badge>
          <Badge variant="outline">{project.type}</Badge>
          <Badge variant="secondary">{project.year}</Badge>
        </div>
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight">{project.title}</h1>
        <p className="max-w-3xl text-muted-foreground">{project.summary}</p>
      </header>

      <section className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 prose prose-invert max-w-none prose-headings:text-foreground prose-p:text-muted-foreground prose-strong:text-foreground prose-a:text-primary">
          {Content ? (
            <Content />
          ) : project.caseStudy ? (
            <>
              <h2>Contesto</h2>
              <p>{project.caseStudy.contesto}</p>

              <h2>Interventi</h2>
              <ul>
                {project.caseStudy.interventi.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              <h2>Risultati</h2>
              <ul>
                {project.caseStudy.risultati.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </>
          ) : (
            <>
              <h2>Contesto</h2>
              <p>
                Questo progetto e stato sviluppato per migliorare chiarezza del messaggio, esperienza utente e risultati di business.
              </p>
              <h2>Approccio</h2>
              <p>
                Ho lavorato su struttura, design e implementazione tecnica con attenzione a performance e facilita di manutenzione.
              </p>
              <h2>Risultato</h2>
              <p>
                Il risultato e una base solida su cui iterare velocemente con nuovi test e ottimizzazioni.
              </p>
            </>
          )}
        </div>

        <aside className="lg:col-span-4 space-y-4">
          <div className="rounded-lg border border-border bg-card p-5">
            <p className="text-xs font-mono text-primary">RUOLO</p>
            <p className="mt-2 text-sm text-muted-foreground">{project.role}</p>
          </div>

          <div className="rounded-lg border border-border bg-card p-5">
            <p className="text-xs font-mono text-primary">STRUMENTI</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {project.stack.map((item) => (
                <Badge key={item} variant="outline">{item}</Badge>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {liveLink ? (
              <Button asChild>
                <a href={liveLink.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                  {liveLink.label} <ExternalLink className="w-4 h-4" />
                </a>
              </Button>
            ) : (
              <Button variant="outline" disabled>Nessun link pubblico</Button>
            )}
            <Button variant="outline" asChild>
              <Link href="/contact">Contattami</Link>
            </Button>
          </div>
        </aside>
      </section>

      <section className="mt-14 border-t border-border pt-10">
        <p className="section-title">Prossimo progetto</p>
        <h2 className="mt-4 text-2xl font-semibold">{nextProject.title}</h2>
        <div className="mt-4">
          <Button variant="outline" asChild>
            <Link href={`/work/${nextProject.slug}`} className="flex items-center gap-2">
              Apri prossimo case study <ArrowRight className="w-4 h-4" />
            </Link>
          </Button>
        </div>
      </section>
    </article>
  )
}
