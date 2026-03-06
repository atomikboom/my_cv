"use client"

import * as React from "react"
import { profile } from "@/content/profile"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

export function ContactForm() {
  const [status, setStatus] = React.useState<string>("")

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    if (profile.contactFormAction) return

    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const name = String(formData.get("name") || "")
    const email = String(formData.get("email") || "")
    const subject = String(formData.get("subject") || "Richiesta dal portfolio")
    const message = String(formData.get("message") || "")

    const body = encodeURIComponent(`Nome: ${name}\nEmail: ${email}\n\n${message}`)
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${body}`
    setStatus("Apertura client email completata. Se preferisci invio diretto, imposta NEXT_PUBLIC_FORMSPREE_ENDPOINT.")
  }

  return (
    <form
      action={profile.contactFormAction || undefined}
      method="POST"
      onSubmit={handleSubmit}
      className="space-y-4"
    >
      <input type="text" name="_gotcha" className="hidden" tabIndex={-1} autoComplete="off" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="name" className="text-sm">Nome</label>
          <Input id="name" name="name" required className="mt-1" />
        </div>
        <div>
          <label htmlFor="email" className="text-sm">Email</label>
          <Input id="email" name="email" type="email" required className="mt-1" />
        </div>
      </div>

      <div>
        <label htmlFor="subject" className="text-sm">Oggetto</label>
        <Input id="subject" name="subject" className="mt-1" />
      </div>

      <div>
        <label htmlFor="message" className="text-sm">Messaggio</label>
        <Textarea id="message" name="message" required className="mt-1" />
      </div>

      <Button type="submit">{profile.contactFormAction ? "Invia messaggio" : "Apri email"}</Button>
      <p className="text-xs text-muted-foreground">
        {profile.contactFormAction
          ? "Form attivo con endpoint esterno."
          : "Nessun endpoint configurato: il form apre il tuo client email."}
      </p>
      {status ? <p className="text-xs text-primary">{status}</p> : null}
    </form>
  )
}

