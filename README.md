# Portfolio personale (Next.js)

Template portfolio pronto per essere pubblicato online gratuitamente.

## 1) Personalizza i tuoi dati

Aggiorna prima questo file:

- `src/content/profile.ts`

Qui puoi modificare:

- Nome e ruolo
- Bio e disponibilita
- Email e link social
- URL del sito (`NEXT_PUBLIC_SITE_URL`)

Per aggiornare i lavori:

- `src/content/projects/index.ts`

Per aggiungere un case study completo:

- crea un file `.mdx` in `src/content/projects/case-studies/` con lo stesso `slug` del progetto.

## 2) Avvio in locale

```bash
npm install
npm run dev
```

Build di verifica:

```bash
npm run lint
npm run build
```

## 3) Form contatti

Puoi usare due modalita:
- `NEXT_PUBLIC_FORMSPREE_ENDPOINT` impostata: invio diretto tramite Formspree.
- variabile non impostata: fallback su apertura client email (`mailto:`).

## 4) Deploy gratuito su Vercel

1. Carica il progetto su GitHub.
2. Vai su [Vercel](https://vercel.com), importa la repository.
3. Aggiungi env var:
   - `NEXT_PUBLIC_SITE_URL=https://tuo-dominio.vercel.app`
   - `NEXT_PUBLIC_FORMSPREE_ENDPOINT=https://formspree.io/f/tuo-endpoint` (opzionale, consigliata)
4. Deploy.

Ogni push su GitHub aggiorna automaticamente il sito.
