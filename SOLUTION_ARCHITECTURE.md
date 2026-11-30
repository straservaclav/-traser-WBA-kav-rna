# Solution Architecture – Kavárna Štraser

## 1. Přehled

Jednostránkový prezentační web kavárny. Řešení je čistě **frontendové**: statické soubory, žádný backend, databáze ani sestavovací krok (build). Web běží přímo v prohlížeči a lze ho hostovat na libovolném statickém hostingu, například GitHub Pages.

## 2. Technologie

| Vrstva | Technologie | Účel |
|---|---|---|
| Struktura | HTML5 | sémantický obsah stránky |
| Styly | Tailwind CSS 3.4.16 (CDN) | veškerý vzhled pomocí utility tříd, bez vlastního CSS |
| Logika | JavaScript (ES6+, bez knihoven) | interaktivita a nastavení Tailwindu |
| Písma | Google Fonts | Bricolage Grotesque, Plus Jakarta Sans |
| Verzování | Git + GitHub | historie změn po jednotlivých částech webu |

## 3. Architektura

```mermaid
flowchart LR
    U["Návštěvník<br/>(prohlížeč)"] --> H["index.html"]
    H --> T["Tailwind CSS<br/>(CDN)"]
    H --> S["script.js"]
    H --> F["Google Fonts"]
    H --> I["images/<br/>17 fotografií"]
    S --> C["Konfigurace Tailwindu<br/>barvy, písma, rozměry"]
    S --> M["Moduly: menu · slider ·<br/>podrobnosti · formulář"]
```

Pořadí načítání:

1. Prohlížeč načte `index.html`.
2. V `<head>` se načte Tailwind CDN a hned za ním `script.js`. Ten nastaví `tailwind.config`, takže barvy a písma platí už při prvním vykreslení.
3. Po načtení stránky (`DOMContentLoaded`) se spustí interaktivní moduly.
4. Fotky mimo první obrazovku se načítají až při posunu (`loading="lazy"`).

## 4. Struktura souborů

```
index.html                – obsah a struktura stránky
script.js                 – konfigurace Tailwindu a interaktivita
images/                   – fotografie (JPG, zmenšené pro web)
README.md                 – stručný popis projektu
SOLUTION_ARCHITECTURE.md  – tento dokument
.gitignore                – vynechání systémových souborů macOS
```

## 5. Struktura stránky

| Část | Prvek | Obsah |
|---|---|---|
| Hlavička | `<header>` | název kavárny, navigace, tlačítko rezervace e–mailem |
| Postranní menu | `<nav id="sidebar">` | odkazy na sekce, adresa |
| Úvod | `<section id="domu">` | nadpis, popis, tlačítka, fotka |
| Nabídka | `<section id="nabidka">` | slider se 6 kartami (`<article>`) |
| O nás | `<section id="o-nas">` | fotka, text, tři údaje (`<dl>`) |
| Galerie | `<section id="galerie">` | 8 fotek (`<figure>`) |
| Kontakt | `<section id="kontakt">` | adresa a rezervace (`<address>`) |
| Novinky | `<section id="novinky">` | výzva a formulář s jedním inputem |
| Patička | `<footer>` | odkazy, ikony, © Václav Štraser 2026 |

## 6. JavaScript moduly (`script.js`)

| # | Modul | Chování | Události |
|---|---|---|---|
| 0 | Konfigurace Tailwindu | barvy, písma, šířka obsahu, zaoblení | – |
| 1 | Postranní menu | otevření a zavření, focus na první odkaz, `inert` u zavřeného menu | `click`, `keydown` (Esc) |
| 2 | Slider nabídky | posun šipkami a tečkami, z konce na začátek, přepočet teček podle šířky | `click`, `scroll`, `ResizeObserver` |
| 3 | Podrobnosti | rozbalení informací v kartě, stav v `aria-expanded` | `click` |
| 4 | Odběr novinek | kontrola e–mailu regulárním výrazem, hláška přes `aria-live`, nic se neodesílá | `submit`, `input` |

## 7. Design systém

| Token | Barva | Použití |
|---|---|---|
| `black` | #1F1610 | nadpisy, tmavé plochy, primární tlačítko |
| `white` | #FDFAF6 | karty, text na tmavém pozadí |
| `page` | #EFE8DF | pozadí stránky |
| `bar` | #E5D9CA | hlavička |
| `side` | #D7C6B2 | postranní menu |
| `accent` | #8A6A50 | karty nabídky, tlačítka, ikony, focus |
| `accent-dark` | #5A4232 | stav po najetí myší |
| `mid` / `body` / `muted` | #6E5545 / #35281F / #6F6157 | malé nadpisky, text, popisky |

- **Písma:** Bricolage Grotesque (nadpisy, navigace, tlačítka), Plus Jakarta Sans (text).
- **Rozměry:** obsah max. 1120 px (`max-w-container`), mezera mezi sekcemi 112 px, zaoblení 25 px (`rounded-card`) a 15 px (`rounded-tile`).

## 8. Responzivita

| Šířka | Změna |
|---|---|
| < 400 px | tlačítko rezervace v hlavičce jen jako ikona |
| ≥ 480 px | galerie ve 2 sloupcích |
| ≥ 520 px | slider ukazuje 2 karty |
| ≥ 768 px | navigace v hlavičce, úvod, O nás a kontakt ve 2 sloupcích, galerie ve 4 |
| ≥ 950 px | slider ukazuje 3 karty |

## 9. Přístupnost (WCAG 2.1 AA)

- kontrast textu min. 4,5 : 1, velkého textu a ikon min. 3 : 1
- odkaz „Přeskočit na obsah“, viditelný rámeček při ovládání klávesnicí
- sémantické značky a správné pořadí nadpisů (h1 → h2 → h3)
- alt texty u fotek, `aria-label` u ikon, `aria-expanded` u menu a podrobností
- klikací plochy min. 24 × 24 px, menu se zavírá klávesou Esc
- respektuje nastavení „omezit pohyb“ (bez plynulého posunu)

## 10. Nasazení

Web nepotřebuje build. Stačí nahrát `index.html`, `script.js` a `images/` na statický hosting. Pro GitHub Pages: Settings → Pages → větev `main`, složka `/ (root)`.

## 11. Omezení a možná rozšíření

- **Tailwind přes CDN** je vhodný pro vývoj a školní projekt. Pro ostrý provoz se doporučuje sestavit CSS přes Tailwind CLI (menší soubor, bez varování v konzoli).
- **Formulář novinek** adresu jen kontroluje. Pro skutečné odesílání by bylo potřeba napojení na službu (např. e–mailový newsletter).
- **Kontaktní údaje** (adresa, test@test.cz) jsou ukázkové.