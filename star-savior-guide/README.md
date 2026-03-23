# 🎮 Star Savior Database

Database multilingue (EN/IT) per Star Savior con CMS integrato. Guida completa per principianti e giocatori esperti.

## ✨ Caratteristiche

- 🌐 **Multilingue**: Switch istantaneo tra Inglese e Italiano
- 🎨 **CMS Visuale**: Modifica contenuti senza toccare codice
- 📱 **Responsive**: Funziona su desktop, tablet e mobile
- ⚡ **Veloce**: Next.js + CDN immagini
- 🖼️ **Gestione Immagini**: Upload drag-and-drop
- 📊 **Tier List Dinamiche**: Filtra per PvE/PvP

## 🚀 Deploy in 3 Passi

### Passo 1: Crea Progetto Sanity

1. Vai su [sanity.io/manage](https://sanity.io/manage)
2. Clicca "Create new project"
3. Nome: `Star Savior DB`
4. Dataset: `production`
5. **Copia il Project ID** (lo trovi in Project Settings)

### Passo 2: Deploy su Vercel (1 Click)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

**Variabili d'ambiente da configurare:**

| Nome | Valore |
|------|--------|
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | Il Project ID copiato sopra |
| `NEXT_PUBLIC_SANITY_DATASET` | `production` |
| `NEXT_PUBLIC_SANITY_API_VERSION` | `2024-03-15` |
| `SANITY_API_TOKEN` | Vedi sotto come generarlo |

**Per generare il token:**
1. In Sanity Manage, vai su API → Tokens
2. Clicca "Add API token"
3. Nome: `Production Token`
4. Permissions: `Editor` (o `Administrator` per sicurezza)
5. Copia il token e incollalo in Vercel

### Passo 3: Importa Dati Iniziali

Una volta deployato:

```bash
# Clona il repository da Vercel
git clone https://github.com/tuousername/star-savior-guide.git
cd star-savior-guide

# Installa dipendenze
npm install

# Crea file .env.local
cp .env.local.example .env.local
# Modifica .env.local con i tuoi dati

# Importa dati di esempio
npm run import-data
```

## 📝 Utilizzo del CMS (Sanity Studio)

### Accesso

- **Locale**: `http://localhost:3333` (dopo `npm run sanity`)
- **Online**: `https://TUO-PROJECT-ID.sanity.studio`

### Aggiungere un Personaggio

1. Clicca su "Characters / Personaggi" nel menu
2. Clicca "Add new"
3. Compila i campi:
   - **Name**: Inserisci nome EN e IT
   - **Slug**: Clicca "Generate" (crea URL automatico)
   - **Rarity**: SSR/SR/R
   - **Element**: Fuoco/Acqua/etc
   - **Portrait**: Trascina immagine o caricala
   - **Tier**: Assegna tier PvE e PvP
   - **Beginner Friendly**: Spunta se adatto a principianti
4. Clicca "Publish" in alto a destra

### Aggiungere una Guida

1. Vai su "Guide & Articles"
2. Clicca "Add new"
3. Inserisci:
   - Titolo in EN e IT
   - Categoria (Beginner/Journey/etc)
   - Contenuto: usa l'editor rich text (supporta immagini!)
   - Imposta "Featured" per mostrarla in homepage
4. Publish

### Modificare Immagini

- Le immagini si caricano trascinandole nel campo apposito
- Sanity le ottimizza automaticamente
- Supporta: JPG, PNG, WebP, SVG, GIF

## 🛠️ Sviluppo Locale

```bash
# Installa dipendenze
npm install

# Configura variabili
mv .env.local.example .env.local
# Edita .env.local con i tuoi dati

# Avvia Next.js
npm run dev
# http://localhost:3000

# Avvia Sanity Studio (in un altro terminale)
npm run sanity
# http://localhost:3333
```

## 📁 Struttura Progetto

```
src/
├── app/[locale]/          # Pagine con routing i18n
│   ├── page.tsx           # Homepage
│   ├── characters/        # Lista personaggi
│   │   └── [slug]/        # Dettaglio personaggio
│   ├── tier-list/         # Tier list
│   └── guides/            # Guide
├── components/            # Componenti React
├── sanity/               # Configurazione CMS
│   ├── schemaTypes/      # Modelli dati
│   └── lib/              # Client Sanity
└── messages/             # Traduzioni EN/IT
```

## 🎯 Personalizzazione

### Cambiare Colori

Modifica `tailwind.config.js`:
```js
colors: {
  fire: '#FF6B6B',    // Modifica questi valori
  water: '#4ECDC4',
  // ...
}
```

### Aggiungere Campi

1. Modifica file in `src/sanity/schemaTypes/`
2. Aggiungi campo all'oggetto `fields`
3. Ricarica Sanity Studio

Esempio:
```typescript
{
  name: 'voiceActor',
  title: 'Voice Actor',
  type: 'string'
}
```

## 📊 Importazione da Fonti Esterne

Ho incluso 3 personaggi di esempio. Per importare i dati dalle tue fonti:

### Da Google Sheets

1. Esporta il tuo spreadsheet come CSV
2. Converti in JSON (usa [convertcsv.com](https://convertcsv.com/))
3. Modifica `scripts/import-data.js` con i tuoi dati
4. Riesegui `npm run import-data`

### Da HideoutGacha/Tychara

I dati vanno copiati manualmente nel CMS, oppure usa web scraping:

```javascript
// Esempio di fetch dati (richiede node-fetch)
const response = await fetch('https://api.hideoutgacha.com/...')
const data = await response.json()
// Poi mappa i campi e usa client.create()
```

## 🔧 Troubleshooting

**Errore: "Project ID not found"**
→ Controlla che le variabili d'ambiente siano configurate correttamente in Vercel

**Immagini non caricate**
→ Verifica che `NEXT_PUBLIC_SANITY_PROJECT_ID` sia corretto

**Cambiamenti non visibili**
→ In Sanity, assicurati di aver cliccato "Publish" (non basta "Save")

**404 su personaggi**
→ Controlla che lo slug sia univoco e non contenga spazi

## 📱 Ottimizzazione Mobile

Il sito è già responsive. Per testare:
- Chrome DevTools → Toggle Device Toolbar
- O visita l'URL da smartphone

## 🌟 Prossime Feature Consigliate

- [ ] Filtri avanzati sui personaggi (client-side)
- [ ] Comparatore personaggi
- [ ] Calcolatore stats
- [ ] Integration con API gioco (se disponibile)

## 📄 Licenza

MIT - Libero utilizzo e modifica.

---

**Supporto**: Se hai problemi, controlla:
1. Documentazione Sanity: [sanity.io/docs](https://sanity.io/docs)
2. Documentazione Next.js: [nextjs.org/docs](https://nextjs.org/docs)
3. Issue su GitHub

**Fatto con ❤️ per la community di Star Savior**
