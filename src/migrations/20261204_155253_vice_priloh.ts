import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-sqlite'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.run(sql`CREATE TABLE \`poptavky_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`prilohy_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`poptavky\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`prilohy_id\`) REFERENCES \`prilohy\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`poptavky_rels_order_idx\` ON \`poptavky_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`poptavky_rels_parent_idx\` ON \`poptavky_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`poptavky_rels_path_idx\` ON \`poptavky_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`poptavky_rels_prilohy_id_idx\` ON \`poptavky_rels\` (\`prilohy_id\`);`)
  // přenést dosavadní jednu přílohu každé poptávky do nového seznamu příloh
  await db.run(sql`INSERT INTO \`poptavky_rels\` (\`order\`, \`parent_id\`, \`path\`, \`prilohy_id\`)
    SELECT 1, \`id\`, 'prilohy', \`priloha_id\` FROM \`poptavky\` WHERE \`priloha_id\` IS NOT NULL;`)
  await db.run(sql`PRAGMA foreign_keys=OFF;`)
  await db.run(sql`CREATE TABLE \`__new_poptavky\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`stav\` text DEFAULT 'nova' NOT NULL,
  	\`poznamka\` text,
  	\`jmeno\` text NOT NULL,
  	\`email\` text NOT NULL,
  	\`telefon\` text,
  	\`typ_stolu\` text,
  	\`rozmery\` text,
  	\`zprava\` text,
  	\`souhlas\` integer,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL
  );
  `)
  await db.run(sql`INSERT INTO \`__new_poptavky\`("id", "stav", "poznamka", "jmeno", "email", "telefon", "typ_stolu", "rozmery", "zprava", "souhlas", "updated_at", "created_at") SELECT "id", "stav", "poznamka", "jmeno", "email", "telefon", "typ_stolu", "rozmery", "zprava", "souhlas", "updated_at", "created_at" FROM \`poptavky\`;`)
  await db.run(sql`DROP TABLE \`poptavky\`;`)
  await db.run(sql`ALTER TABLE \`__new_poptavky\` RENAME TO \`poptavky\`;`)
  await db.run(sql`PRAGMA foreign_keys=ON;`)
  await db.run(sql`CREATE INDEX \`poptavky_updated_at_idx\` ON \`poptavky\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`poptavky_created_at_idx\` ON \`poptavky\` (\`created_at\`);`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.run(sql`DROP TABLE \`poptavky_rels\`;`)
  await db.run(sql`ALTER TABLE \`poptavky\` ADD \`priloha_id\` integer REFERENCES prilohy(id);`)
  await db.run(sql`CREATE INDEX \`poptavky_priloha_idx\` ON \`poptavky\` (\`priloha_id\`);`)
}
