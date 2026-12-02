# Sett opp arrangørinnlogging

## 1. Opprett Supabase-prosjekt

Gå til [Supabase Dashboard](https://supabase.com/dashboard/projects), opprett et prosjekt og vent til det er ferdig opprettet.

## 2. Opprett databasen

Åpne prosjektets **SQL Editor**, kjør hele innholdet i `schema.sql`. Det oppretter tilbuds- og arrangementstabellene, bildeopplasting og Row Level Security (RLS).

## 3. Konfigurer Supabase i Vercel

Åpne Vercel-prosjektet **ungostensjo**, gå til **Settings → Environment Variables**, og legg inn disse variablene for **Production, Preview og Development**:

- `SUPABASE_URL`: Supabase-prosjektets **Project URL**.
- `SUPABASE_ANON_KEY`: Supabase-prosjektets **anon / publishable key**.

Finn verdiene på Supabase-prosjektets **Connect**-side eller under **Project Settings → API Keys**. Ikke bruk `service_role`- eller secret key som klientnøkkel, og ikke lagre noen av dem i GitHub.

Nettsiden henter disse verdiene fra `/api/config` ved lasting. API-ruta trenger bare den offentlige anon/publishable key-en. I Supabase **Authentication → URL Configuration**, legg til `https://ungostensjo.vercel.app/**` i Redirect URLs, slik at invitasjonslenker og glemt passord sender brukeren tilbake til nettsiden.

Kartgrensen bruker forenklede koordinater fra den administrative OpenStreetMap-relasjonen [Østensjø 1279952](https://www.openstreetmap.org/relation/1279952). Dataene er lagret i `boundary.js` for rask innlasting. © OpenStreetMap-bidragsytere, tilgjengelig under [ODbL](https://www.openstreetmap.org/copyright).

## 4. Slå av offentlig registrering og inviter arrangører

I Supabase, åpne **Authentication → Providers → Email**, slå av **Allow new users to sign up**. Opprett eller inviter deretter hver arrangør fra **Authentication → Users → Add user**. Ingen registrering er tilgjengelig på den offentlige nettsiden.

Etter at hver arrangør er opprettet, godkjenn kontoen fra **SQL Editor** med dens e-postadresse. Kjør denne setningen separat per arrangør:

```sql
insert into public.organizers (user_id)
select id from auth.users where lower(email) = lower('arrangør@eksempel.no')
on conflict (user_id) do nothing;
```

Bare kontoer i `organizers` får publisere. Hver arrangør kan bare redigere tilbud og arrangementer som har kontoens bruker-ID som `owner_id`. Deaktiver en arrangør ved å slette vedkommendes rad i `public.organizers`.

## 5. Kjør appen på nytt

Etter at miljøvariablene er lagret, gjør en ny Production deployment i Vercel (**Deployments → Redeploy**) slik at nettsiden leser inn konfigurasjonen. Kontroller `/api/config` viser prosjekt-URL og en `supabaseAnonKey` uten å dele nøkkelen offentlig. Logg så inn med den inviterte arrangørkontoen.

Inntil Supabase-prosjektet er opprettet og miljøvariablene er satt, virker nettsiden med lokale tilbud, men ikke innlogging/publisering. Besøkende trenger aldri konto.
