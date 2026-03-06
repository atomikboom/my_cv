import type { Metadata } from "next"
import { profile } from "@/content/profile"
import { ContactForm } from "@/components/contact/contact-form"

export const metadata: Metadata = {
  title: "Contatti",
  description: `Contatta ${profile.fullName} per progetti di marketing, comunicazione e automazione.`,
}

export default function ContactPage() {
  return (
    <div className="container py-14 md:py-20">
      <p className="section-title">Contatti</p>
      <h1 className="mt-4 text-4xl md:text-5xl font-bold tracking-tight">Mettiamoci in contatto</h1>
      <p className="mt-3 text-muted-foreground max-w-2xl">
        Attualmente sono assunto presso ZOTUP S.r.l. Il form resta disponibile per networking professionale e contatti mirati.
      </p>

      <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <aside className="lg:col-span-4 space-y-4">
          <div className="rounded-lg border border-border bg-card p-4">
            <p className="text-xs font-mono text-primary">EMAIL</p>
            <a href={`mailto:${profile.email}`} className="mt-2 block text-sm text-muted-foreground hover:text-primary">
              {profile.email}
            </a>
          </div>
          <div className="rounded-lg border border-border bg-card p-4">
            <p className="text-xs font-mono text-primary">TELEFONO</p>
            <a href={`tel:${profile.phone.replace(/\s+/g, "")}`} className="mt-2 block text-sm text-muted-foreground hover:text-primary">
              {profile.phone}
            </a>
          </div>
          <div className="rounded-lg border border-border bg-card p-4">
            <p className="text-xs font-mono text-primary">LINKEDIN</p>
            <a href={profile.linkedinUrl} target="_blank" rel="noopener noreferrer" className="mt-2 block text-sm text-muted-foreground hover:text-primary">
              Profilo LinkedIn
            </a>
          </div>
          <div className="rounded-lg border border-border bg-card p-4">
            <p className="text-xs font-mono text-primary">LOCATION</p>
            <p className="mt-2 text-sm text-muted-foreground">{profile.location}</p>
          </div>
        </aside>

        <div className="lg:col-span-8 rounded-lg border border-border bg-card p-6">
          <ContactForm />
        </div>
      </div>
    </div>
  )
}
