import Link from "next/link"
import { profile } from "@/content/profile"

export function Footer() {
  return (
    <footer className="mt-20 border-t border-border bg-card">
      <div className="container py-12 grid grid-cols-1 md:grid-cols-3 gap-10">
        <div className="space-y-3">
          <p className="font-semibold text-lg">{profile.fullName}</p>
          <p className="text-sm text-muted-foreground max-w-sm">{profile.headline}</p>
          <p className="text-xs text-primary font-mono">{profile.availability}</p>
          <a href={`mailto:${profile.email}`} className="inline-block text-sm text-primary hover:underline">
            {profile.email}
          </a>
        </div>

        <div>
          <p className="text-sm font-medium mb-3">Navigazione</p>
          <nav className="space-y-2 text-sm text-muted-foreground flex flex-col">
            <Link href="/" className="hover:text-foreground">Profilo</Link>
            <Link href="/work" className="hover:text-foreground">Progetti</Link>
            <Link href="/about" className="hover:text-foreground">Chi sono</Link>
            <Link href="/contact" className="hover:text-foreground">Contatti</Link>
          </nav>
        </div>

        <div>
          <p className="text-sm font-medium mb-3">Social</p>
          <nav className="space-y-2 text-sm text-muted-foreground flex flex-col">
            <a href={profile.linkedinUrl} target="_blank" rel="noopener noreferrer" className="hover:text-foreground">LinkedIn</a>
            {profile.githubUrl ? (
              <a href={profile.githubUrl} target="_blank" rel="noopener noreferrer" className="hover:text-foreground">GitHub</a>
            ) : null}
            {profile.instagramUrl ? (
              <a href={profile.instagramUrl} target="_blank" rel="noopener noreferrer" className="hover:text-foreground">Instagram</a>
            ) : null}
          </nav>
        </div>
      </div>

      <div className="container py-5 border-t border-border text-xs text-muted-foreground flex flex-col sm:flex-row gap-2 justify-between">
        <p>© {new Date().getFullYear()} {profile.fullName}</p>
        <p>{profile.location}</p>
      </div>
    </footer>
  )
}
