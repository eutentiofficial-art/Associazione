# Studio Legale – Landing demo

## Deploy su Cloudflare Pages (drag & drop)

1. Salva `index.html`, `_headers`, `_redirects` in una cartella chiamata `studio-legale`.
2. Cloudflare Dashboard → Workers & Pages → Create application → Pages → Upload assets.
3. Trascina la cartella `studio-legale` (non i singoli file).
4. Deploy. Otterrai `https://nome-progetto.pages.dev`.

## Test responsive

Apri il link su smartphone. Il menu hamburger deve comparire sotto 768px.
Le card devono impilarsi in una colonna su mobile e due su tablet/desktop.

## Cosa NON è ancora fatto

- Form non invia a Supabase (solo `alert` demo)
- Nessuna automazione email
- Solo 2 settori nella mappa `ARGOMENTI` (malasanità, famiglia)
- Il resto dei settori è solo visivo# Associazione
