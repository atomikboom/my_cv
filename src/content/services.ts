export type Service = {
  title: string
  description: string
  deliverables: string[]
}

export const services: Service[] = [
  {
    title: "Comunicazione Digitale",
    description: "Piano editoriale e operativita omnicanale per aumentare presenza e coerenza del brand.",
    deliverables: ["Strategia contenuti", "Calendario editoriale", "Gestione canali social"],
  },
  {
    title: "Website e Landing Page",
    description: "Pagine orientate a chiarezza del messaggio, conversione e velocita di caricamento.",
    deliverables: ["Wireframe", "Design/UI", "Implementazione e ottimizzazione"],
  },
  {
    title: "Gestione Campagne",
    description: "Gestione campagne Google/Meta in ottica performance e controllo budget.",
    deliverables: ["Setup tracking", "Campagne e test", "Report periodici"],
  },
  {
    title: "Automazione Marketing",
    description: "Workflow automatici per ridurre lavoro manuale e aumentare efficacia operativa.",
    deliverables: ["Analisi processi", "Automazioni Python/AI", "Documentazione e handover"],
  },
]
