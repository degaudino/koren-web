import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-sqlite'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.run(sql`CREATE TABLE \`clanky_stranka\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`nadtitulek\` text DEFAULT 'Články',
  	\`nadpis\` text DEFAULT 'Z dílny' NOT NULL,
  	\`perex\` text DEFAULT 'Jak vybrat dřevo, jak se starat o stůl z masivu a co se u nás zrovna děje.',
  	\`prazdno\` text DEFAULT 'Zatím tu žádné články nejsou. Brzy něco napíšeme.',
  	\`seo_title\` text DEFAULT 'Články z dílny',
  	\`seo_description\` text DEFAULT 'Jak vybrat dřevo, jak pečovat o stůl z masivu a co se děje v dílně. Články truhlářské dílny KOŘEN.',
  	\`updated_at\` text,
  	\`created_at\` text
  );
  `)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.run(sql`DROP TABLE \`clanky_stranka\`;`)
}
