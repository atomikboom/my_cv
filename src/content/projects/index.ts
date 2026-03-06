import { Project } from "@/types/project"

export const projects: Project[] = [
  {
    slug: "zotup-marketing-automation",
    title: "ZOTUP - Marketing omnicanale e automazione",
    year: 2024,
    area: "Automation",
    type: "AI Automation",
    tags: ["Marketing Automation", "Python", "AI", "Omnicanale"],
    summary:
      "Gestione comunicazione online/offline e automazione di processi marketing per migliorare efficienza operativa e continuita di output.",
    role: "Marketing & Comunicazione",
    stack: ["Python", "AI Tools", "Social Media", "Content Workflow"],
    caseStudy: {
      contesto: "Necessita di rendere piu veloce e coerente la comunicazione su canali multipli, riducendo attivita manuali ripetitive.",
      interventi: [
        "Strutturazione del flusso contenuti online/offline.",
        "Implementazione automazioni su task marketing ricorrenti.",
        "Allineamento operativo tra produzione contenuti e distribuzione.",
      ],
      risultati: [
        "Riduzione dei tempi operativi su attivita ripetitive.",
        "Migliore continuita di pubblicazione e coerenza comunicativa.",
      ],
    },
    coverImage: { src: "/images/project_landing_page.png", alt: "Workflow marketing e automazione" },
    featured: true,
    ndaSafe: true,
  },
  {
    slug: "corus-communication-system",
    title: "CORUS S.r.l. - Comunicazione aziendale integrata",
    year: 2023,
    area: "Performance",
    type: "Landing",
    tags: ["Website", "Social Media", "Eventi", "Brand Consistency"],
    summary:
      "Gestione coordinata della comunicazione aziendale su website, social, materiali grafici e fiere.",
    role: "Consulente Comunicazione",
    stack: ["Website CMS", "Meta", "Google", "Adobe Suite"],
    caseStudy: {
      contesto: "Esigenza di un presidio costante della comunicazione aziendale su piu canali, online e offline.",
      interventi: [
        "Coordinamento contenuti sito e social.",
        "Produzione materiali grafici per comunicazione istituzionale e fiere.",
        "Supporto alla pianificazione editoriale.",
      ],
      risultati: [
        "Maggiore uniformita visiva e messaggio coerente tra canali.",
        "Flusso operativo piu ordinato tra attività digitali e materiali offline.",
      ],
    },
    coverImage: { src: "/images/project_landing_page.png", alt: "Comunicazione aziendale integrata" },
    featured: true,
    ndaSafe: true,
  },
  {
    slug: "individualsocks-digital-growth",
    title: "IndividualSocks - Website, social e campagne",
    year: 2023,
    area: "Performance",
    type: "Google Ads",
    tags: ["E-commerce", "Google Ads", "Meta Ads", "Social Media"],
    summary:
      "Creazione e gestione della presenza digitale con approccio end-to-end: sito, contenuti e campagne paid.",
    role: "Digital Marketing Specialist",
    stack: ["Google Ads", "Meta Ads", "Website", "Analytics"],
    caseStudy: {
      contesto: "Brand e-commerce con necessita di consolidare presenza digitale e attivare una gestione continuativa delle campagne.",
      interventi: [
        "Setup/gestione website e contenuti social.",
        "Configurazione campagne Google e Meta.",
        "Monitoraggio risultati e ottimizzazione progressiva.",
      ],
      risultati: [
        "Presenza digitale completa e maggior controllo delle attivita di acquisizione.",
        "Migliore integrazione tra contenuti organici e paid media.",
      ],
    },
    coverImage: { src: "/images/project_landing_page.png", alt: "Progetto digital growth e-commerce" },
    featured: true,
    ndaSafe: true,
  },
  {
    slug: "brignoli-granulati-social-campaigns",
    title: "Brignoli Granulati - Comunicazione social e campagne",
    year: 2023,
    area: "Performance",
    type: "Meta Ads",
    tags: ["Social Media", "Campaign Management", "Business Manager"],
    summary:
      "Collaborazione per gestire internamente la comunicazione tramite social media e campagne Business Manager.",
    role: "Supporto Comunicazione Digitale",
    stack: ["Meta Business Manager", "Social Content", "Visual Design"],
    caseStudy: {
      contesto: "Azienda con obiettivo di gestire internamente comunicazione social e campagne in modo piu strutturato.",
      interventi: [
        "Supporto operativo su social media.",
        "Impostazione e gestione campagne su Business Manager.",
        "Riorganizzazione contenuti in ottica continuita.",
      ],
      risultati: [
        "Maggiore autonomia interna nella gestione comunicazione digitale.",
        "Processo campagne piu ordinato e monitorabile.",
      ],
    },
    coverImage: { src: "/images/project_landing_page.png", alt: "Comunicazione social e campagne digitali" },
    featured: true,
    ndaSafe: true,
  },
  {
    slug: "chorustyle-communication",
    title: "CHORUSTYLE - Comunicazione online e offline",
    year: 2020,
    area: "Creative",
    type: "Social",
    tags: ["Comunicazione Integrata", "Social", "Materiali Offline"],
    summary:
      "Contratto di 6 mesi con focus sulla gestione della comunicazione aziendale online e offline.",
    role: "Comunicazione Aziendale",
    stack: ["Adobe Suite", "Social Media", "Content Production"],
    caseStudy: {
      contesto: "Richiesta di supporto temporaneo per presidiare comunicazione aziendale online e offline.",
      interventi: [
        "Gestione contenuti digitali e materiali di comunicazione.",
        "Coordinamento operativo dei canali attivi.",
      ],
      risultati: [
        "Comunicazione piu stabile durante il periodo di collaborazione.",
      ],
    },
    coverImage: { src: "/images/project_photography.png", alt: "Comunicazione online e offline" },
    ndaSafe: true,
  },
  {
    slug: "camillo-botticini-architecture-internship",
    title: "Studio Camillo Botticini - Tirocinio comunicazione visiva",
    year: 2018,
    area: "Creative",
    type: "Photography",
    tags: ["Architettura", "Visual Research", "Fotografia"],
    summary:
      "Tirocinio formativo in ambito architettura con sviluppo di sensibilita visiva, composizione e racconto degli spazi.",
    role: "Tirocinio",
    stack: ["Fotografia", "Post-produzione", "Visual Storytelling"],
    caseStudy: {
      contesto: "Esperienza formativa in studio di architettura per affinare metodo visivo e sensibilita compositiva.",
      interventi: [
        "Supporto su contenuti fotografici e documentazione visiva.",
        "Analisi e rappresentazione degli spazi in chiave comunicativa.",
      ],
      risultati: [
        "Consolidamento di competenze visuali poi applicate in ambito marketing.",
      ],
    },
    coverImage: { src: "/images/project_photography.png", alt: "Contenuti visuali per architettura" },
    ndaSafe: true,
  },
  {
    slug: "rattix-still-life",
    title: "RATTIX - Still life di prodotto",
    year: 2022,
    area: "Creative",
    type: "Photography",
    tags: ["Still Life", "E-commerce Visual", "Product Communication"],
    summary:
      "Produzione fotografica still life per valorizzare i prodotti online e migliorare la comunicazione visiva.",
    role: "Fotografia Prodotto",
    stack: ["Lightroom", "Photoshop", "Set Foto"],
    caseStudy: {
      contesto: "Necessita di migliorare presentazione prodotto in ambiente e-commerce.",
      interventi: [
        "Realizzazione set fotografico still life.",
        "Post-produzione ottimizzata per canali digitali.",
      ],
      risultati: [
        "Contenuti visivi piu coerenti con obiettivi promozionali online.",
      ],
    },
    coverImage: { src: "/images/project_photography.png", alt: "Still life prodotto" },
    featured: false,
    ndaSafe: true,
  },
  {
    slug: "volleyball-club-communication",
    title: "Comunicazione sportiva per squadre nazionali",
    year: 2022,
    area: "Creative",
    type: "Social",
    tags: ["Sport", "Community", "Editoriale", "Social Content"],
    summary:
      "Collaborazione marketing/comunicazione per tre squadre di pallavolo militanti in Serie B e A2.",
    role: "Marketing & Comunicazione",
    stack: ["Social Media", "Visual Content", "Community Management"],
    caseStudy: {
      contesto: "Supporto comunicazione per realta sportive attive in campionati nazionali.",
      interventi: [
        "Pianificazione contenuti social.",
        "Produzione visual e coordinamento pubblicazioni.",
      ],
      risultati: [
        "Comunicazione piu ordinata e costante durante la stagione sportiva.",
      ],
    },
    coverImage: { src: "/images/project_photography.png", alt: "Comunicazione sportiva" },
    ndaSafe: true,
  },
  {
    slug: "gewiss-communication-internship",
    title: "GEWISS - Supporto reparto comunicazione",
    year: 2020,
    area: "Creative",
    type: "Video",
    tags: ["Product Image", "Brochure", "Social Graphic"],
    summary:
      "Tirocinio in reparto comunicazione con focus su immagini prodotto e realizzazione di asset grafici per brochure e social.",
    role: "Tirocinante Comunicazione",
    stack: ["Adobe Suite", "Photo Editing", "Brand Asset"],
    caseStudy: {
      contesto: "Stage nel reparto comunicazione con focus su contenuti prodotto e supporto asset marketing.",
      interventi: [
        "Gestione immagini prodotto.",
        "Creazione grafiche per brochure e social media.",
      ],
      risultati: [
        "Rafforzamento competenze operative in contesto aziendale strutturato.",
      ],
    },
    coverImage: { src: "/images/project_photography.png", alt: "Asset di comunicazione prodotto" },
    ndaSafe: true,
  },
]

export const projectsByRecent: Project[] = [...projects].sort((a, b) => {
  if (b.year !== a.year) return b.year - a.year
  return a.title.localeCompare(b.title, "it")
})
