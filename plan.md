# Plan: De Zwaluwen e-mailhandtekening generator

## Context
Leden van De Zwaluwen moeten zelf een e-mailhandtekening in vaste huisstijl kunnen maken. Webapp op Vercel: links formulier, rechts realtime preview van twee layouts (naast elkaar / onder elkaar), elk met kopieerknoppen. Basis = bestaande HTML-table van gebruiker (logo `https://www.dezwaluwen.nl/wp-content/uploads/dezwaluwen/logo_signature.png`, Arial 12pt, vaste adres/website).

Plan wordt bij start ook naar `plan.md` in projectroot gekopieerd.

## Beslissingen
- Stack: Vite + React + TypeScript, statisch, geen backend.
- Aanpasbaar: naam, functie, telefoon (T:), e-mail (E:). Rest vast.
- E-mail staat niet in originele table: toegevoegd als `E:` regel onder `T:`. Lege velden (telefoon/e-mail) worden weggelaten.
- Logo blijft op dezwaluwen.nl gehost: geen eigen assets nodig.
- Per layout twee knoppen: "Kopieer handtekening" (rich text) en "Kopieer HTML" (broncode).

## Bestanden
- `index.html`, `package.json`, `vite.config.ts`, `tsconfig.json` (scaffold via `npm create vite@latest . -- --template react-ts`)
- `src/signature.ts` — `escapeHtml()`, `wideSignature(data)`, `stackedSignature(data)`: geven HTML-string terug. Wide = gebruikerstable 1-op-1 met velden ingevuld. Stacked = één kolom: groet, naam/functie, logo, W/T/E, adres onder elkaar.
- `src/App.tsx` — state `{naam, functie, telefoon, email}`, twee-kolom layout, formulier links, rechts twee preview-kaarten. Preview via `dangerouslySetInnerHTML` met dezelfde string als kopie (ge-escaped input, dus veilig).
- `src/copy.ts` — `copyRich(html)`: `navigator.clipboard.write([new ClipboardItem({'text/html': …, 'text/plain': …})])`; `copySource(html)`: `navigator.clipboard.writeText(html)`. Knop toont kort "Gekopieerd".
- `src/App.css` — eenvoudige grid, stapelt op mobiel (<800px).

Placeholders in formulier: huidige waarden (Jorre Spijker / Technische Commissie / 06 51 88 66 52) als voorbeeld.

## Stappen
1. Scaffold Vite, deps installeren → verify: `npm run build` slaagt.
2. `signature.ts` + `App.tsx` + `copy.ts` + CSS → verify: `npm run dev`, typen werkt realtime in beide previews.
3. Kopiëren testen in browser → verify: rich text plakken in Gmail-instellingen toont opgemaakte handtekening met logo; HTML-knop levert broncode.
4. Deploy: `vercel` (preview) na akkoord, daarna `vercel --prod` op verzoek.

## Verificatie
- `npm run build` zonder fouten.
- Browser (Chrome): invoer `<b>test</b>` verschijnt letterlijk (escaping werkt).
- Lege telefoon/e-mail: regel verdwijnt, geen losse `T:`.
- Rich-copy plakken in Gmail/Outlook web: opmaak + logo behouden.

## Open punt
Vercel CLI verouderd (65.12.1); advies `npm i -g vercel@latest` vóór deploy.
