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

Nettsiden henter disse verdiene fra `/api/config` ved lasting. API-ruta trenger bare den offentlige anon/publishable key-en.

## 4. Slå av offentlig registrering og inviter arrangører

I Supabase, åpne **Authentication → Providers → Email**, slå av **Allow new users to sign up**. Opprett eller inviter deretter hver arrangør fra **Authentication → Users → Add user**. Ingen registrering er tilgjengelig på den offentlige nettsiden.

Hver konto kan bare redigere tilbud og arrangementer som har kontoens bruker-ID som `owner_id`. Det holder publisering av egne tilbud adskilt mellom arrangørene.

## 5. Kjør appen på nytt

Etter at miljøvariablene er lagret, gjør en ny Production deployment i Vercel (**Deployments → Redeploy**) slik at nettsiden leser inn konfigurasjonen. Kontroller `/api/config` viser prosjekt-URL og en `supabaseAnonKey` uten å dele nøkkelen offentlig. Logg så inn med den inviterte arrangørkontoen.

Inntil Supabase-prosjektet er opprettet og miljøvariablene er satt, virker nettsiden med lokale tilbud, men ikke innlogging/publisering. Besøkende trenger aldri konto.
