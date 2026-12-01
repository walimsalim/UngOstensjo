# UngØstensjø

Nettside for å finne fritidsklubber, aktiviteter, helsetilbud og arrangementer i Østensjø. Besøkende kan søke og bruke kartet uten å logge inn. Arrangører publiserer og oppdaterer tilbud etter Supabase-oppsett.

## Lokalt

Åpne `index.html` i nettleseren eller kjør:

```sh
npx serve .
```

## Arrangørinnlogging og publisering

Følg oppsettet i [`supabase/README.md`](supabase/README.md), og kjør [`supabase/schema.sql`](supabase/schema.sql). Supabase-konfigurasjon er ikke satt opp ennå; uten dette fungerer nettsiden med lokale tilbud, men arrangører kan ikke logge inn, publisere eller oppdatere innhold. Ikke legg en Supabase service role key i klientkoden.

## Deploy

Koblet til GitHub-repositoriet [`walimsalim/UngOstensjo`](https://github.com/walimsalim/UngOstensjo) og Vercel-prosjektet `ungostensjo`. Nye commits på `main` deployes automatisk når Git-integrasjonen er aktiv.
