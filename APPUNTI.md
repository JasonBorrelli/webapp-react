# APPUNTI — Struttura del sito GamePulse

Documento di riferimento della web app **GamePulse** (catalogo videogiochi).
Descrive ogni file **sorgente** del progetto, passo passo. Le cartelle generate
(`node_modules/`, `dist/`) e `.git/` sono volutamente escluse.

---

## 1. Panoramica

- **Tipo progetto:** Single Page Application (SPA) React.
- **Bundler/dev server:** Vite.
- **Routing:** React Router (client-side).
- **UI:** Bootstrap 5 (CSS) + stili custom + icone `lucide-react`.
- **Backend dati:** API esterna su `http://localhost:3000` (endpoint `GET /games`).

### Stack (`package.json`)

| Dipendenza | Versione | Ruolo |
|------------|----------|-------|
| react / react-dom | ^19.3.1 | Libreria UI |
| react-router-dom | ^7.18.7 | Routing SPA |
| bootstrap | ^5.3.9 | CSS di base |
| lucide-react | ^1.81.0 | Icone SVG |
| vite | ^8.3.6 | Build tool / dev server |
| eslint (+ plugin) | ^10.x | Linting |

### Comandi

| Comando | Effetto |
|---------|---------|
| `npm run dev` | Avvia il dev server Vite (HMR) |
| `npm run build` | Build di produzione in `dist/` |
| `npm run preview` | Anteprima locale della build |
| `npm run lint` | Esegue ESLint su tutto il progetto |

---

## 2. Flusso di avvio (passo passo)

1. `index.html` contiene `<div id="root">` e carica `src/main.jsx`.
2. `src/main.jsx` importa Bootstrap + `src/index.css`, crea la root React e
   renderizza `<App />` dentro `<StrictMode>`.
3. `src/App.jsx` avvolge tutto in `BrowserRouter` e definisce le `Routes`.
4. Le rotte sono annidate dentro `layout/AppLayout.jsx`, che mostra
   `AppHeader` + `<Outlet />` (la pagina corrente) + `AppFooter`.
5. Ogni percorso mostra una pagina:
   - `/` → `pages/HomePage.jsx`
   - `/about` → `pages/AboutPage.jsx`
   - `/games` → `pages/GamesPage.jsx`
   - `*` (qualsiasi altra) → `pages/notFound.jsx`

---

## 3. Albero delle cartelle (solo sorgenti)

```
webapp-react/
├─ index.html
├─ package.json
├─ vite.config.js
├─ eslint.config.js
├─ pnpm-lock.yaml
├─ .gitignore
├─ README.md
├─ .vscode/
│  └─ settings.json
├─ public/
│  ├─ favicon.svg
│  └─ icons.svg
├─ src/
│  ├─ main.jsx
│  ├─ App.jsx
│  ├─ index.css
│  └─ assets/
│     ├─ hero.png
│     ├─ react.svg
│     ├─ vite.svg
│     └─ img/            (12 copertine giochi)
├─ layout/
│  ├─ AppLayout.jsx
│  ├─ AppHeader.jsx
│  └─ AppFooter.jsx
├─ pages/
│  ├─ HomePage.jsx
│  ├─ AboutPage.jsx
│  ├─ GamesPage.jsx
│  └─ notFound.jsx
├─ components/           (vuota)
├─ libs/
│  ├─ var.js
│  └─ gameImages.js
└─ style/
   ├─ AppHeader.css
   ├─ GamesPage.css
   └─ notFound.css
```

---

## 4. Descrizione file per file

### Root

#### `index.html`
Entry point HTML. Contiene il `<div id="root">` dove React monta l'app, il
`<meta viewport>`, il titolo e il collegamento alla favicon (`/favicon.svg`).
Carica il modulo `src/main.jsx`.

#### `package.json`
Metadati del progetto (`"type": "module"`), script npm e dipendenze/devDependencies.

#### `vite.config.js`
Configurazione Vite: registra il plugin `@vitejs/plugin-react` (supporto JSX e HMR).

#### `eslint.config.js`
Configurazione ESLint "flat": ignora `dist`, applica regole JS consigliate,
`react-hooks` e `react-refresh`, con variabili globali del browser e parsing JSX.

#### `pnpm-lock.yaml`
Lockfile generato dal package manager (pnpm): fissa le versioni esatte delle
dipendenze. Non va modificato a mano.

#### `.gitignore`
Esclude da Git: `node_modules`, `dist`, log, file locali e cartelle editor
(tranne `.vscode/extensions.json`).

#### `README.md`
README template di Vite (React). Documentazione di default, non specifica del progetto.

#### `.vscode/settings.json`
Impostazioni personali dell'editor: colori interfaccia VS Code tramite estensione
Peacock (`peacock.color`). Non influenza il sito.

### src/

#### `src/main.jsx`
Punto di ingresso React. Importa `bootstrap/dist/css/bootstrap.min.css`,
`src/index.css` e `App`; crea la root con `createRoot` sul nodo `#root` e
renderizza `<App />` in `<StrictMode>`.

#### `src/App.jsx`
Definisce il routing: `BrowserRouter` + `Routes`. Le pagine sono annidate nel
layout comune (`AppLayout`) tramite `Route` figlie, con `path="*"` come fallback 404.

#### `src/index.css`
Stili globali: import dei font Google (`Alatsi`, `Instrument Sans`,
`Red Hat Mono`), stile `body` (sfondo `#0B1326`, testo `#DAE2FD`), reset dei link.

#### `src/assets/hero.png`
Immagine decorativa attualmente **non utilizzata**.

#### `src/assets/react.svg` / `src/assets/vite.svg`
Loghi di default del template Vite. Attualmente **non utilizzati**.

#### `src/assets/img/*`
Copertine dei giochi (verticali), importate da `libs/gameImages.js`:

| File | Gioco (id API) |
|------|----------------|
| `The Witcher 3 Wild Hunt cover.jpeg` | The Witcher 3 (13) |
| `elden-ring-pc-game-steam-europe-cover.webp` | Elden Ring (14) |
| `Baldur's Gate 3 cover.webp` | Baldur's Gate 3 (15) |
| `The Legend of Zelda Breath of the Wild cover.jpg` | Zelda: BotW (16) |
| `god-of-war-pc-game-steam-cover-1.webp` | God of War (17) |
| `Red Dead Redemption 2.jpg` | Red Dead Redemption 2 (18) |
| `DOOM Eternal cover.webp` | DOOM Eternal (19) |
| `Counter-Strike 2 cover.webp` | Counter-Strike 2 (20) |
| `EA Sports FC 25 cover.webp` | EA Sports FC 25 (21) |
| `NBA 2K25 cover.jpeg` | NBA 2K25 (22) |
| `Hollow Knight cover.jpg` | Hollow Knight (23) |
| `Hades cover.jpg` | Hades (24) |

> Nota: esiste un `.jpeg` duplicato di Elden Ring, non usato (si usa il `.webp`).

### layout/

#### `layout/AppLayout.jsx`
Struttura comune a tutte le pagine: colonna flex a tutta altezza con
`AppHeader`, `<main>` (contiene `<Outlet />`) e `AppFooter`.

#### `layout/AppHeader.jsx`
Barra superiore: logo/brand "GamePulse", navigazione (`navLinks` =
Homepage/Games/About) con `NavLink` (evidenzia la rotta attiva) e bottone
"Aggiungi gioco" verso `/games#add`. Icone `Gamepad2` e `Plus` da lucide.
Importa `../style/AppHeader.css`.

#### `layout/AppFooter.jsx`
Footer: riusa gli stili di `AppHeader.css`, mostra brand e anno corrente
(`new Date().getFullYear()`).

### pages/

#### `pages/HomePage.jsx`
Pagina statica semplice: titolo e testo di benvenuto.

#### `pages/AboutPage.jsx`
Placeholder: mostra solo la scritta "AboutPage".

#### `pages/GamesPage.jsx`
Pagina principale del catalogo:
1. Stato `games` (`useState`).
2. `useEffect` al mount: `fetch(`${backendAPI}/games`)`, converte in JSON e
   salva in `games` (con log di debug in console).
3. Render: griglia `.game-cards`; per ogni gioco una card `.game-card` con
   immagine (o placeholder con iniziali), badge categoria, titolo e prezzo
   (`"Gratis"` se `price === 0`, altrimenti `X.XX €`).
4. Helper `initials(name)` genera le iniziali per il placeholder.
Importa `../libs/gameImages.js` e `../style/GamesPage.css`.

#### `pages/notFound.jsx`
Pagina 404: card centrata con icona `Compass`, messaggio e due link
(Homepage / Games). Importa `../style/notFound.css`.

### components/
Cartella **vuota**: destinata a componenti React riutilizzabili (non ancora creata
alcuna UI condivisa).

### libs/

#### `libs/var.js`
Esporta la costante `backendAPI = "http://localhost:3000"`, base URL delle chiamate al backend.

#### `libs/gameImages.js`
Importa staticamente le 12 copertine e le espone come mappa
`gameImages = { id: url }`. Vite trasforma ogni import in un URL (con hash in build).

### style/

#### `style/AppHeader.css`
Stili di header e footer + font. Definisce la palette del tema (sfondo header
`#060E20`, bordi `#464555`, accento ciano `#5DE6FF`, ecc.) e classi come
`.gamepulse-header`, `.gamepulse-brand`, `.gamepulse-nav`, `.gamepulse-add-btn`.

#### `style/GamesPage.css`
Stili del catalogo: griglia responsive `.game-cards`
(`auto-fill, minmax(260px, 1fr)`), card `.game-card`, immagine `.game-card-image`
(`aspect-ratio: 2 / 3`, `object-fit: cover`), placeholder
`.game-card-image-placeholder`, contenuto `.game-card-content`, badge categoria,
titolo e prezzo.

#### `style/notFound.css`
Stili della pagina 404: container centrato, card, badge, titolo, descrizione e
pulsanti (`.gamepulse-btn-primary`, `.gamepulse-btn-secondary`).

### public/

#### `public/favicon.svg`
Icona del sito, referenziata in `index.html`.

#### `public/icons.svg`
Sprite di icone attualmente **non referenziato** dal codice.

---

## 5. Flusso dati di `GamesPage`

```
useEffect (mount)
  └─ fetch(`${backendAPI}/games`)
       └─ response.json()  → array di giochi
            └─ setGames(data)
                 └─ render .game-cards
                      └─ per ogni gioco:
                           - gameImages[game.id]  → immagine (o placeholder)
                           - game.category.name    → badge
                           - game.name             → titolo
                           - game.price            → prezzo
```

Struttura di un gioco restituito dall'API:

```json
{
  "id": 14,
  "name": "Elden Ring",
  "price": 59.99,
  "category": { "id": 11, "name": "RPG", "description": "..." }
}
```

---

## 6. Convenzioni e note

- **Palette tema:** sfondo `#0B1326`, superfici `#131B2E`/`#222A3D`,
  bordi `#464555`, testo `#DAE2FD`/`#C7C4D8`, accento `#5DE6FF`.
- **Font:** titoli `Alatsi`, testi `Instrument Sans`, dati tecnici `Red Hat Mono`.
- **Naming CSS:** prefisso `gamepulse-` per header/footer/404; `game-card*` per il catalogo.
- **Asset inutilizzati:** `src/assets/hero.png`, `react.svg`, `vite.svg`,
  `public/icons.svg`.
- **Cartella `components/` vuota:** qui andrebbero estratti componenti come
  `GameCard`, `Header`, `Footer`.
- **Backend richiesto:** la pagina `/games` mostra dati solo con il backend attivo
  su `http://localhost:3000`.
