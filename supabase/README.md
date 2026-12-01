# Oppsett for UngØstensjø

Nettsiden kan vises uten konto og uten Supabase; da brukes lokale tilbud i `app.js`. Supabase kobler på publisering, bildeopplasting og arrangørinnlogging.

1. Opprett et Supabase-prosjekt og kjør `schema.sql` i SQL Editor.
2. Opprett arrangørbrukere i Authentication → Users. Slå av offentlig registrering, og inviter bare ansatte som skal publisere.
3. Sett `supabaseUrl` og `supabaseAnonKey` i `CONFIG` øverst i `app.js` med prosjektets Project URL og anon/publishable key. Disse verdiene er offentlige klientverdier; aldri legg service role key i nettleserkode.
4. Opprett en bruker per tilbudseier. RLS gir hver arrangør bare tilgang til tilbud, arrangementer og bildefiler som tilhører deres bruker. For en felles organisasjonskonto kan flere ansatte bruke samme konto.

Bildefiler er begrenset til JPG, PNG eller WebP under 5 MB. Supabase Auth gir arrangørpålogging; besøkende trenger ikke konto. Tilbudenes startdata og kartpunkter i `app.js` er redaksjonelt vedlikeholdt og bør verifiseres før lansering.
