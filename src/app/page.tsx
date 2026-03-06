import Link from "next/link"
import { ArrowRight, CheckCircle2 } from "lucide-react"
import { profile } from "@/content/profile"
import { projectsByRecent } from "@/content/projects"
import { ProjectCard } from "@/components/portfolio/project-card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { experience } from "@/content/experience"
import { services } from "@/content/services"
import { proof } from "@/content/proof"

export default function HomePage() {
  const featuredProjects = projectsByRecent.filter((item) => item.featured).slice(0, 4)

  return (
    <div>
      <section className="container pt-16 md:pt-24 pb-14 md:pb-20">
        <p className="section-title">Presentazione</p>
        <h1 className="mt-4 text-5xl md:text-7xl font-bold tracking-tight">{profile.fullName}.</h1>
        <h2 className="mt-3 text-4xl md:text-6xl font-bold text-muted-foreground tracking-tight">
          Profilo professionale: marketing, comunicazione e automazione.
        </h2>
        <p className="mt-6 max-w-2xl text-muted-foreground leading-relaxed">
          {profile.headline}
        </p>
        <p className="mt-3 text-sm text-primary font-mono">{profile.availability}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button variant="outline" asChild>
            <Link href="/work" className="flex items-center gap-2">
              Vedi progetti <ArrowRight className="w-4 h-4" />
            </Link>
          </Button>
          <Button asChild>
            <a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer">Scarica CV</a>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/contact">Contattami</Link>
          </Button>
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <article className="rounded-lg border border-border bg-card p-4">
            <p className="text-xs text-primary font-mono">RUOLO ATTUALE</p>
            <p className="text-sm mt-2 text-foreground">{profile.currentRole}</p>
          </article>
          <article className="rounded-lg border border-border bg-card p-4">
            <p className="text-xs text-primary font-mono">SETTORE</p>
            <p className="text-sm mt-2 text-foreground">{profile.sector}</p>
          </article>
          <article className="rounded-lg border border-border bg-card p-4">
            <p className="text-xs text-primary font-mono">ESPERIENZA</p>
            <p className="text-sm mt-2 text-foreground">{profile.yearsExperience}</p>
          </article>
          <article className="rounded-lg border border-border bg-card p-4">
            <p className="text-xs text-primary font-mono">STATO</p>
            <p className="text-sm mt-2 text-foreground">{profile.availability}</p>
          </article>
        </div>
      </section>

      <section className="container py-12 border-t border-border">
        <p className="section-title">Dati chiave</p>
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          {proof.map((item) => (
            <article key={item.label} className="rounded-lg border border-border bg-card p-5">
              <p className="text-2xl font-semibold">{item.value}</p>
              <p className="text-sm text-muted-foreground mt-1">{item.label}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="container py-14 border-t border-border">
        <p className="section-title">Profilo</p>
        <div className="mt-5 max-w-3xl space-y-4 text-muted-foreground leading-relaxed">
          {profile.bio.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </section>

      <section className="container py-14 border-t border-border">
        <p className="section-title">Competenze operative</p>
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5">
          {services.map((service) => (
            <article key={service.title} className="rounded-lg border border-border bg-card p-5">
              <h3 className="text-lg font-semibold">{service.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{service.description}</p>
              <ul className="mt-3 space-y-2 text-sm">
                {service.deliverables.map((deliverable) => (
                  <li key={deliverable} className="flex items-start gap-2 text-muted-foreground">
                    <CheckCircle2 className="w-4 h-4 mt-0.5 text-primary shrink-0" />
                    <span>{deliverable}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="container py-14 border-t border-border">
        <p className="section-title">Esperienza</p>
        <div className="mt-6 space-y-5">
          {experience.map((item) => (
            <article key={item.period + item.company} className="rounded-lg border border-border bg-card p-5">
              <p className="text-xs font-mono text-primary">{item.period}</p>
              <h3 className="mt-2 text-lg font-semibold">{item.role}</h3>
              <p className="text-sm mt-1">{item.company}</p>
              <p className="mt-2 text-sm text-muted-foreground">{item.summary}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="container py-14 border-t border-border">
        <div className="flex items-center justify-between gap-3">
          <p className="section-title">Progetti selezionati</p>
          <Link href="/work" className="text-sm text-primary">Vedi tutto</Link>
        </div>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>

      <section className="container py-16 border-t border-border">
        <Badge variant="secondary">Stato professionale</Badge>
        <h2 className="mt-4 text-3xl md:text-4xl font-bold tracking-tight">Attualmente assunto presso ZOTUP S.r.l.</h2>
        <p className="mt-3 max-w-2xl text-muted-foreground">
          Mantengo il form contatti attivo per networking professionale, opportunita future e collaborazioni selezionate.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button variant="outline" asChild>
            <Link href="/contact">Contatti</Link>
          </Button>
          <Button asChild>
            <a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer">Scarica CV</a>
          </Button>
        </div>
      </section>
    </div>
  )
}
