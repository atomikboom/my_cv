import type { Metadata } from "next"
import { profile } from "@/content/profile"
import { Badge } from "@/components/ui/badge"
import { certifications } from "@/content/certifications"

export const metadata: Metadata = {
  title: "Chi Sono",
  description: `Profilo professionale di ${profile.fullName}: esperienza in marketing, comunicazione e automazione.`,
}

const skills = [
  {
    area: "Adobe",
    stack: "Photoshop, InDesign, Bridge, Lightroom, Illustrator, Premiere",
    level: "Avanzato",
    icons: [
      { id: "adobephotoshop", name: "Photoshop" },
      { id: "adobeillustrator", name: "Illustrator" },
      { id: "adobeindesign", name: "InDesign" },
      { id: "adobelightroom", name: "Lightroom" },
      { id: "adobepremierepro", name: "Premiere Pro" },
      { id: "adobeaftereffect", name: "After Effects" },
    ],
  },
  {
    area: "Automation",
    stack: "Python, AI workflow per marketing",
    level: "Avanzato",
    icons: [
      { id: "python", name: "Python" },
      { id: "n8n", name: "n8n" },
      { id: "ai", name: "AI" },
    ],
  },
  {
    area: "Office",
    stack: "Word, Excel, PowerPoint",
    level: "Avanzato",
    icons: [
      { id: "microsoftword", name: "Word" },
      { id: "microsoftexcel", name: "Excel" },
      { id: "microsoftpowerpoint", name: "PowerPoint" },
    ],
  },
  {
    area: "Web & Tracking",
    stack: "Website, analytics e monitoraggio performance",
    level: "Avanzato",
    icons: [
      { id: "html", name: "HTML" },
      { id: "css", name: "CSS" },
      { id: "javascript", name: "JavaScript" },
      { id: "wordpress", name: "WordPress" },
      { id: "googletagmanager", name: "Google Tag Manager" },
      { id: "googleanalytics", name: "Google Analytics" },
      { id: "googlesearchconsole", name: "Search Console" },
      { id: "googlelookerstudio", name: "Looker Studio" },
    ],
  },
  {
    area: "Social & Ads",
    stack: "Comunicazione digitale, social media e advertising",
    level: "Avanzato",
    icons: [
      { id: "instagram", name: "Instagram" },
      { id: "facebook", name: "Facebook" },
      { id: "linkedin", name: "LinkedIn" },
      { id: "whatsapp", name: "WhatsApp" },
      { id: "googleads", name: "Google Ads" },
    ],
  },
]

const education = [
  "Laurea Magistrale LABA (Fotografia e Video d’Industria, d’Architettura e Pubblicitaria) - 110/110",
  "Laurea Triennale LABA (Fotografia e Video) - 110/110",
]

export default function AboutPage() {
  return (
    <div className="container py-14 md:py-20">
      <p className="section-title">Profilo</p>
      <h1 className="mt-4 text-4xl md:text-5xl font-bold tracking-tight">Chi sono</h1>
      <p className="mt-3 text-sm text-primary font-mono">{profile.availability}</p>

      <div className="mt-8 max-w-3xl space-y-4 text-muted-foreground leading-relaxed">
        {profile.bio.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>

      <section className="mt-14 border-t border-border pt-10">
        <p className="section-title">Competenze</p>
        <div className="mt-6 space-y-3">
          {skills.map((skill) => (
            <article
              key={skill.area}
              className="group rounded-lg border border-border bg-card p-4 md:p-5 transition-all duration-200 hover:border-primary/60 hover:shadow-[0_0_0_1px_rgba(45,212,191,0.25)]"
            >
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
                <div>
                  <h3 className="font-semibold group-hover:text-primary transition-colors">{skill.area}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{skill.stack}</p>
                </div>
                <Badge variant={skill.level === "Avanzato" ? "default" : "secondary"}>{skill.level}</Badge>
              </div>

              <div className="mt-5 flex flex-wrap gap-4">
                {skill.icons.map((icon) => (
                  <div
                    key={icon.id}
                    className="group/icon relative h-24 w-24 rounded-xl border border-border bg-background flex items-center justify-center transition-all duration-300 hover:-translate-y-1.5 hover:scale-105 hover:border-primary hover:shadow-[0_16px_40px_-18px_rgba(45,212,191,0.85)]"
                    title={icon.name}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={`/icons/tools/${icon.id}.svg`}
                      alt={`${icon.name} icon`}
                      width={52}
                      height={52}
                      loading="lazy"
                    />
                    <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md border border-border bg-card px-2.5 py-1 text-xs text-foreground opacity-0 pointer-events-none transition-all duration-200 group-hover/icon:opacity-100 group-hover/icon:translate-y-1">
                      {icon.name}
                    </span>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-14 border-t border-border pt-10">
        <p className="section-title">Certificazioni</p>
        <div className="mt-6 space-y-3">
          {certifications.map((item) => (
            <article key={`${item.title}-${item.issueDate}`} className="rounded-lg border border-border bg-card p-5">
              <div className="flex items-start gap-3">
                <div className="h-10 w-10 rounded-md border border-border bg-background flex items-center justify-center mt-0.5">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`/icons/certifications/${item.icon}.svg`}
                    alt={`${item.issuer} icon`}
                    width={20}
                    height={20}
                    loading="lazy"
                  />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold">{item.title}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{item.issuer}</p>
                  <p className="text-sm text-muted-foreground mt-1">
                    Data rilascio: {item.issueDate}
                    {item.expiryDate ? ` · Data scadenza: ${item.expiryDate}` : ""}
                  </p>
                  {item.credentialId ? (
                    <p className="text-xs text-muted-foreground mt-1">ID credenziale: {item.credentialId}</p>
                  ) : null}
                  {item.credentialUrl ? (
                    <a
                      href={item.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex mt-3 text-xs px-3 py-1.5 rounded-md border border-border hover:border-primary/60 hover:text-primary transition-colors"
                    >
                      Mostra credenziale
                    </a>
                  ) : null}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-14 border-t border-border pt-10">
        <p className="section-title">Formazione</p>
        <div className="mt-6 space-y-3">
          {education.map((item) => (
            <article key={item} className="rounded-lg border border-border bg-card p-5 text-sm text-muted-foreground">
              {item}
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}
