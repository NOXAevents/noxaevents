# NOXA Events — web

Web značky NOXA Events. React 19 + Vite + TypeScript + Tailwind CSS, dvojjazyčný (SK/EN), pripravený pre GitHub Pages.

## Štruktúra stránok

| Stránka | SK URL | EN URL |
|---|---|---|
| Domov | `/sk` | `/en` |
| Služby (pripravuje sa) | `/sk/sluzby` | `/en/services` |
| Galéria | `/sk/galeria` | `/en/gallery` |
| O nás | `/sk/o-nas` | `/en/about` |
| Kontakt | `/sk/kontakt` | `/en/contact` |

Koreň `/` presmeruje na `/sk`. Neexistujúce stránky zobrazia 404.

## Kde sa čo upravuje

- **Texty (SK aj EN):** `src/i18n.tsx` — všetky texty aj URL slugy sú na jednom mieste
- **Budúce typy eventov:** pridaj slug do `PAGES` v `src/i18n.tsx` a komponent do `src/components/Layout.tsx` (`PageBySlug`)
- **Fotky:** `public/photos/` + zoznam v `src/pages/GalleryPage.tsx`
- **Logá:** `public/logo-large.png`, `public/logo-mark.png`
- **Farby a štýly:** `src/index.css`
- **Kontaktný e-mail:** `src/i18n.tsx` → `contact.emailPlaceholder` (zatiaľ zástupná hodnota)

## Spustenie lokálne

```bash
npm install
npm run dev        # http://localhost:3000
```

## Build a test

```bash
npm run build      # produkčný build do dist/ (pre náhľad)
npm run preview    # lokálny náhľad buildu
```

## Nasadenie na GitHub Pages

1. Nahraj projekt do repozitára `NOXAevents/noxaevents` (vetva `main`).
2. V repozitári: **Settings → Pages → Source: GitHub Actions**.
3. Workflow `.github/workflows/deploy.yml` sa spustí automaticky po každom pushi do `main`.
   Build používa príznak `--base=/noxaevents/`, takže všetky cesty sedia.
4. Web bude na `https://noxaevents.github.io/noxaevents/`.

Priame otvorenie podstránok rieši `public/404.html` (presmeruje na aplikáciu) + skript v `index.html`, ktorý obnoví pôvodnú URL.

## Čo treba doplniť pred spustením

- Skutočný kontaktný e-mail (príp. telefón, sociálne siete)
- Potvrdenie / doplnenie textu O nás (zatiaľ označený ako pracovný návrh)
- Definícia služieb — potom sa doplnia podstránky jednotlivých typov eventov
