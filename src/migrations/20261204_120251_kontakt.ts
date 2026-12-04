import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-sqlite'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.run(sql`CREATE TABLE \`kontakt_oteviraci_doba\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`dny\` text NOT NULL,
  	\`cas\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`kontakt\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`kontakt_oteviraci_doba_order_idx\` ON \`kontakt_oteviraci_doba\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`kontakt_oteviraci_doba_parent_id_idx\` ON \`kontakt_oteviraci_doba\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`kontakt\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`nadpis\` text DEFAULT 'Přijďte si sáhnout na dřevo.' NOT NULL,
  	\`perex\` text DEFAULT 'Nejlíp se o stole mluví přímo v dílně – nad fošnami, ze kterých bude. Zavolejte, napište, nebo se domluvte na návštěvě. Odpovídáme do dvou pracovních dnů.',
  	\`oteviraci_poznamka\` text DEFAULT 'V dílně často řežeme a brousíme, proto prosím návštěvu vždy předem domluvte – ať na vás máme čas a nejsme zrovna u stroje.',
  	\`jak_k_nam_nadpis\` text DEFAULT 'Jak k nám',
  	\`jak_k_nam\` text DEFAULT 'Dílna je v bývalé stodole na kraji obce, asi 15 minut autem z Jihlavy. Za vjezdem do dvora je místo na parkování.
  
  Na vlakové nádraží v Polné pro vás po domluvě rádi zajedeme.
  
  Pokud chcete vidět konkrétní dřevo, napište nám předem – připravíme fošny, ze kterých se dá vybírat.',
  	\`mapa_url\` text,
  	\`vyzva_nadpis\` text DEFAULT 'Máte představu o stole?',
  	\`vyzva_text\` text DEFAULT 'Popište nám ji ve formuláři – stačí pár vět a rozměry. Ozveme se s návrhem a cenou.',
  	\`seo_title\` text DEFAULT 'Kontakt a dílna',
  	\`seo_description\` text DEFAULT 'Kontakt na truhlářskou dílnu KOŘEN – telefon, e-mail, adresa dílny a otevírací doba. Návštěva po domluvě.',
  	\`updated_at\` text,
  	\`created_at\` text
  );
  `)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.run(sql`DROP TABLE \`kontakt_oteviraci_doba\`;`)
  await db.run(sql`DROP TABLE \`kontakt\`;`)
}
