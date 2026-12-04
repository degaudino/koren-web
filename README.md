# KOŘEN – web

Jednostránkový web pro výrobu stolů z masivu na míru. Postavený na Next.js 16 a Payload CMS 3 s databází SQLite. Veškerý obsah se upravuje v administraci, kód není potřeba měnit.

## Spuštění

Potřebujete Node.js 22+ a pnpm.

```bash
pnpm install
cp .env.example .env   # doplňte PAYLOAD_SECRET
pnpm seed              # naplní web výchozími texty a ukázkovými realizacemi
pnpm dev
```

- Web: http://localhost:3000
- Administrace: http://localhost:3000/admin. První založený účet dostane automaticky roli admin.

## Proměnné prostředí

| Proměnná | Význam |
| --- | --- |
| `DATABASE_URL` | Cesta k databázi SQLite, např. `file:./koren.db` |
| `PAYLOAD_SECRET` | Dlouhý náhodný řetězec pro šifrování přihlášení |
| `SEED_ADMIN_EMAIL`, `SEED_ADMIN_PASSWORD` | Nepovinné. Pokud jsou vyplněné, `pnpm seed` založí admin účet. |

## Co se dá upravit v administraci

- **Obsah stránky**: úvod, O nás (včetně čísel), Co vyrábíme (typy stolů s cenou od), Naše stoly a Jak to probíhá.
- **Realizace**: galerie hotových stolů (dřevina, podnož, fotky).
- **Poptávky**: zprávy z formuláře na webu, včetně stavu (nová / řeší se / vyřízeno / spam), interní poznámky a přiložené inspirace.
- **Nastavení webu**: kontakty, adresa dílny, e-mail pro nové poptávky, sociální sítě a SEO.

Po uložení změn se stránka sama obnoví, takže není potřeba nic znovu sestavovat.

Uživatelé mají roli **admin** (vše včetně správy uživatelů) nebo **editor** (obsah a poptávky).

## Poptávkový formulář

Formulář kontroluje údaje na serveru (Zod). Přijme jednu přílohu do 10 MB (JPG, PNG, WebP, HEIC nebo PDF) a skrytým polem odfiltruje roboty. Každá poptávka se uloží do administrace.

Na e-mail se poptávky zatím neposílají, protože není nastavený e-mailový adaptér a Payload zprávy jen vypisuje do konzole. Před spuštěním webu je potřeba doplnit SMTP nebo službu typu Resend v `src/payload.config.ts`.

## Příkazy

| Příkaz | Co dělá |
| --- | --- |
| `pnpm dev` | Vývojový server |
| `pnpm build` / `pnpm start` | Produkční build a spuštění |
| `pnpm seed` | Výchozí obsah, jen pokud je web prázdný |
| `pnpm seed:force` | Přepíše texty a znovu založí ukázkové realizace |
| `pnpm lint` | ESLint |
| `pnpm test:int` | Integrační testy (Vitest) |
| `pnpm test:e2e` | Testy v prohlížeči (Playwright, server si spustí sám). Na macOS 13 spouštějte s `PW_CHANNEL=chrome`. |
| `pnpm generate:types` | Přegeneruje `src/payload-types.ts` po změně kolekcí |

## Struktura

```
src/
  app/(frontend)/      stránka, layout, styly, server action formuláře
  app/(payload)/       administrace a API (generuje Payload)
  components/          formulář, galerie, dekorace (letokruhy, náhled dřeva)
  lib/content.ts       načítání obsahu pro stránku
  payload/             kolekce, globály, přístupová práva, hooky
  seed/                výchozí obsah
```

## Známá omezení

- `Dockerfile` a `docker-compose.yml` jsou zatím původní šablona Payloadu, která počítá s MongoDB. Pro nasazení s SQLite je potřeba je upravit, případně přejít na Postgres.
- Nahrané soubory se ukládají na disk do `/media`. Při nasazení na hosting bez trvalého disku je potřeba úložiště typu S3.
