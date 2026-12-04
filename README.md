# KOŘEN – web

Web pro výrobu stolů z masivu na míru: úvodní stránka s poptávkovým formulářem, Kontakt, Články a Zásady osobních údajů. Postavený na Next.js 16 a Payload CMS 3 s databází SQLite. Veškerý obsah se upravuje v administraci, kód není potřeba měnit.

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
| `NEXT_PUBLIC_SERVER_URL` | Veřejná adresa webu (např. `https://koren-stoly.cz`). Použije se v odkazech v e-mailech. |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` | SMTP server pro odesílání e-mailů. Bez `SMTP_HOST` se e-maily jen vypisují do konzole. |
| `SMTP_FROM`, `SMTP_FROM_NAME` | Odesílatel upozornění, výchozí jméno je „Web KOŘEN“ |
| `COOKIE_SECURE` | Nepovinné. V produkci se přihlašovací cookie posílá jen přes HTTPS. Pro produkční běh bez HTTPS (např. Docker na vlastním počítači) nastavte `false`. |
| `SEED_ADMIN_EMAIL`, `SEED_ADMIN_PASSWORD` | Nepovinné. Pokud jsou vyplněné, `pnpm seed` založí admin účet. |

## Co se dá upravit v administraci

- **Obsah stránky**: úvod, O nás (včetně čísel), Co vyrábíme (typy stolů s cenou od), Naše stoly a Jak to probíhá.
- **Realizace**: galerie hotových stolů (dřevina, podnož, fotky).
- **Poptávky**: zprávy z formuláře na webu, včetně stavu (nová / řeší se / vyřízeno / spam), interní poznámky a přiložené inspirace.
- **Nastavení webu**: kontakty, adresa dílny, e-mail pro nové poptávky, sociální sítě a SEO.
- **Články**: stránka `/clanky` (přehled) a `/clanky/<adresa>` (detail). Článek má název, perex, hlavní obrázek, text s nadpisy, odrážkami, odkazy a obrázky, datum publikace a SEO. Rozpracovaný článek se uloží jako koncept a na webu se ukáže až po kliknutí na **Publikovat**. Adresa se vytvoří z názvu. Nadpis a úvodní text přehledu se mění v **Stránka Články**.
- **Stránka Kontakt**: text stránky `/kontakt` – nadpis, úvod, otevírací doba, „Jak k nám“, výzva k poptávce a SEO. Telefon, e-mail, adresa a IČO se doplní z Nastavení webu, odkaz na mapu se vytvoří z adresy dílny (Mapy.cz).
- **Zásady osobních údajů**: text stránky `/zasady-ochrany-osobnich-udaju`, rozdělený do sekcí. Údaje o správci (název, IČO, adresa, e-mail) se doplní z Nastavení webu. Výchozí znění je návrh, který je před spuštěním webu potřeba nechat zkontrolovat.

Změny se na webu projeví hned po uložení – stránky se vždy načítají s aktuálním obsahem, nic se znovu nesestavuje.

Uživatelé mají roli **admin** (vše včetně správy uživatelů) nebo **editor** (obsah a poptávky).

## Poptávkový formulář

Formulář kontroluje údaje na serveru (Zod). Přijme až 3 přílohy, každou do 10 MB a dohromady do 25 MB (JPG, PNG, WebP, HEIC nebo PDF). Vybraný soubor jde před odesláním odebrat křížkem. Skrytým polem odfiltruje roboty. Každá poptávka se uloží do administrace.

### Upozornění e-mailem

Na každou novou poptávku přijde upozornění na adresu z **Nastavení webu → E-mail pro nové poptávky** (pokud je prázdná, použije se kontaktní e-mail). Upozornění obsahuje údaje z formuláře a odkaz do administrace. Když na něj odpovíte, odpověď jde rovnou zákazníkovi. E-mail se odesílá až po odpovědi zákazníkovi, takže výpadek pošty formulář nerozbije: poptávka se vždy uloží a chyba se jen zapíše do logu.

Pro odesílání doplňte do `.env` údaje SMTP schránky, ze které má web posílat:

```
SMTP_HOST=smtp.seznam.cz
SMTP_PORT=465
SMTP_USER=web@vase-domena.cz
SMTP_PASS=heslo-ke-schrance
SMTP_FROM=web@vase-domena.cz
```

| Poskytovatel | `SMTP_HOST` | `SMTP_PORT` |
| --- | --- | --- |
| Seznam (vlastní doména i @seznam.cz) | `smtp.seznam.cz` | `465` |
| Google Workspace / Gmail | `smtp.gmail.com` | `465`, heslo musí být „heslo aplikace“ |
| Microsoft 365 | `smtp.office365.com` | `587` |
| Resend | `smtp.resend.com` | `465`, `SMTP_USER=resend`, heslo je API klíč |

U ostatních hostingů najdete údaje v nastavení e-mailu. Port `465` používá šifrování SSL, ostatní porty STARTTLS. `SMTP_FROM` musí být adresa, kterou daná schránka smí odesílat, jinak zprávy skončí ve spamu nebo je server odmítne. Po změně `.env` restartujte server.

## Měření a cookies lišta (Google Tag Manager)

Měřicí kódy se nevkládají do kódu webu, spravují se v Google Tag Manageru (GTM).

1. V GTM vytvořte kontejner typu *Web* a zkopírujte jeho ID (`GTM-XXXXXXX`).
2. Nejdřív v administraci upravte **Zásady osobních údajů → sekce Cookies**. Výchozí text uvádí, že web cookies pro měření nepoužívá.
3. ID vložte do **Nastavení webu → Měření a cookies**. Web pak načte GTM a zobrazí cookies lištu. Prázdné pole znamená žádné měření.

Přepínač **Zobrazovat cookies lištu i bez GTM (testování)** (výchozí: zapnuto) ukáže lištu i bez ID kontejneru, aby šel vyzkoušet vzhled a chování. Nic se přitom neměří. Pokud GTM nepoužíváte, po testování ho vypněte.

Jak to funguje:

- Před načtením GTM web nastaví **Google Consent Mode v2** na „zakázáno“ (`analytics_storage`, `ad_storage`, `ad_user_data`, `ad_personalization` = `denied`).
- Lišta má kategorie **Nezbytné** (vždy zapnuté), **Analytické** (→ `analytics_storage`) a **Marketingové** (→ `ad_storage`, `ad_user_data`, `ad_personalization`). Po každé volbě pošle do GTM `consent update` a událost `cookie_consent_update` s údaji `cookie_consent.analytics` a `cookie_consent.marketing` (true/false).
- U vracejícího se návštěvníka se souhlas obnoví z cookie `cc_cookie` hned, ještě před prvním měřením.
- Souhlas jde kdykoli změnit odkazem **Nastavení cookies** v patičce. Platí 6 měsíců.

Nastavení v GTM:

- **Značky Google** (GA4, Google Ads): souhlas respektují samy. Pro přísnější *základní režim*, který se v ČR doporučuje, jim v *Nastavení souhlasu* zapněte „Vyžadovat další souhlas“ (`analytics_storage`, resp. `ad_storage`). Bez souhlasu se pak vůbec nespustí.
- **Ostatní značky** (Meta Pixel, Hotjar, Sklik…): v *Nastavení souhlasu* zapněte „Vyžadovat další souhlas“ s `ad_storage` (reklama) nebo `analytics_storage` (měření). Případně je spouštějte vlastní událostí `cookie_consent_update` s podmínkou na proměnnou datové vrstvy `cookie_consent.marketing` = `true`.
- Ověření: v GTM režimu **Náhled** (Preview) je na kartě *Consent* vidět výchozí i aktualizovaný stav.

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
  app/(frontend)/      stránky (úvod, kontakt, články, zásady), layout, styly, server action formuláře
  app/(payload)/       administrace a API (generuje Payload)
  app/robots.ts, sitemap.ts   robots.txt a mapa stránek (generují se z obsahu)
  components/          hlavička, patička, logo, formulář, galerie, dekorace
  lib/                 načítání obsahu, výchozí texty, pravidla příloh, e-mail
  migrations/          migrace databáze (spouští se při startu v produkci)
  payload/             kolekce, globály, přístupová práva, číselníky
  seed/                výchozí obsah
```

## Známá omezení

- Nahrané soubory se ukládají na disk (`media/`, `uploads/`). Web proto potřebuje trvalý disk (na Railway Volume), ne hosting typu Vercel – tam by bylo nutné úložiště typu S3.
- Po změně kolekcí nebo polí v `src/payload/` je potřeba vytvořit migraci: `pnpm payload migrate:create <nazev>` a commitnout ji. V produkci se schéma databáze nevytváří samo, migrace se spustí při startu webu.

## Nasazení

Web běží na Railway a nasazuje se automaticky z větve `main`. Návod: [NASAZENI-RAILWAY.md](NASAZENI-RAILWAY.md)
