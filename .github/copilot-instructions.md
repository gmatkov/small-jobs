# Upute za projekt: small-jobs

## Tehnologije i arhitektura
- Ovo je web aplikacija za povezivanje klijenata i obrtnika u Hrvatskoj (`small-jobs`).
- Framework: Nuxt 3/4 (koristi `<script setup lang="ts">`, Composition API i Nuxt direktorij strukturu `app/` i `server/`).
- Baza podataka i Auth: Supabase (`@nuxtjs/supabase`).
- Validacija: Zod (uvijek koristi `.safeParse()` na serverskim rutama).

## Sigurnost i pravila baze podataka
- Za svaku novu tablicu u Supabaseu obavezno napiši SQL migraciju s uključenim Row Level Security (RLS) pravilima.
- Na serverskim API rutama (`server/api/...`) za provjeru prijavljenog korisnika uvijek koristi `await serverSupabaseUser(event)`.
- Nikada ne koristi `v-html` za prikaz korisničkog unosa radi zaštite od XSS napada.

## Stil pisanja koda i komunikacija
- Odgovaraj na hrvatskom jeziku.
- Korisničko sučelje, poruke o greškama i labele moraju biti na čistom hrvatskom jeziku, a valuta je isključivo euro (€).
- Ne mijenjaj postojeću strukturu prijave (`server/api/login.post.ts`) osim ako to izričito ne zatražim.
- Prije većih promjena po više datoteka, kratko objasni plan u 2-3 natuknice.
