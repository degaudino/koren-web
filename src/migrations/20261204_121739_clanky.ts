import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-sqlite'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.run(sql`CREATE TABLE \`clanky\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`nazev\` text,
  	\`perex\` text,
  	\`obrazek_id\` integer,
  	\`obsah\` text,
  	\`slug\` text,
  	\`datum_publikace\` text,
  	\`seo_title\` text,
  	\`seo_description\` text,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`_status\` text DEFAULT 'draft',
  	FOREIGN KEY (\`obrazek_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX \`clanky_obrazek_idx\` ON \`clanky\` (\`obrazek_id\`);`)
  await db.run(sql`CREATE UNIQUE INDEX \`clanky_slug_idx\` ON \`clanky\` (\`slug\`);`)
  await db.run(sql`CREATE INDEX \`clanky_updated_at_idx\` ON \`clanky\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`clanky_created_at_idx\` ON \`clanky\` (\`created_at\`);`)
  await db.run(sql`CREATE INDEX \`clanky__status_idx\` ON \`clanky\` (\`_status\`);`)
  await db.run(sql`CREATE TABLE \`_clanky_v\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`parent_id\` integer,
  	\`version_nazev\` text,
  	\`version_perex\` text,
  	\`version_obrazek_id\` integer,
  	\`version_obsah\` text,
  	\`version_slug\` text,
  	\`version_datum_publikace\` text,
  	\`version_seo_title\` text,
  	\`version_seo_description\` text,
  	\`version_updated_at\` text,
  	\`version_created_at\` text,
  	\`version__status\` text DEFAULT 'draft',
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`latest\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`clanky\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`version_obrazek_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX \`_clanky_v_parent_idx\` ON \`_clanky_v\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`_clanky_v_version_version_obrazek_idx\` ON \`_clanky_v\` (\`version_obrazek_id\`);`)
  await db.run(sql`CREATE INDEX \`_clanky_v_version_version_slug_idx\` ON \`_clanky_v\` (\`version_slug\`);`)
  await db.run(sql`CREATE INDEX \`_clanky_v_version_version_updated_at_idx\` ON \`_clanky_v\` (\`version_updated_at\`);`)
  await db.run(sql`CREATE INDEX \`_clanky_v_version_version_created_at_idx\` ON \`_clanky_v\` (\`version_created_at\`);`)
  await db.run(sql`CREATE INDEX \`_clanky_v_version_version__status_idx\` ON \`_clanky_v\` (\`version__status\`);`)
  await db.run(sql`CREATE INDEX \`_clanky_v_created_at_idx\` ON \`_clanky_v\` (\`created_at\`);`)
  await db.run(sql`CREATE INDEX \`_clanky_v_updated_at_idx\` ON \`_clanky_v\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`_clanky_v_latest_idx\` ON \`_clanky_v\` (\`latest\`);`)
  await db.run(sql`ALTER TABLE \`payload_locked_documents_rels\` ADD \`clanky_id\` integer REFERENCES clanky(id);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_clanky_id_idx\` ON \`payload_locked_documents_rels\` (\`clanky_id\`);`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.run(sql`DROP TABLE \`clanky\`;`)
  await db.run(sql`DROP TABLE \`_clanky_v\`;`)
  await db.run(sql`PRAGMA foreign_keys=OFF;`)
  await db.run(sql`CREATE TABLE \`__new_payload_locked_documents_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`realizace_id\` integer,
  	\`media_id\` integer,
  	\`poptavky_id\` integer,
  	\`prilohy_id\` integer,
  	\`users_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`payload_locked_documents\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`realizace_id\`) REFERENCES \`realizace\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`media_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`poptavky_id\`) REFERENCES \`poptavky\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`prilohy_id\`) REFERENCES \`prilohy\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`users_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`INSERT INTO \`__new_payload_locked_documents_rels\`("id", "order", "parent_id", "path", "realizace_id", "media_id", "poptavky_id", "prilohy_id", "users_id") SELECT "id", "order", "parent_id", "path", "realizace_id", "media_id", "poptavky_id", "prilohy_id", "users_id" FROM \`payload_locked_documents_rels\`;`)
  await db.run(sql`DROP TABLE \`payload_locked_documents_rels\`;`)
  await db.run(sql`ALTER TABLE \`__new_payload_locked_documents_rels\` RENAME TO \`payload_locked_documents_rels\`;`)
  await db.run(sql`PRAGMA foreign_keys=ON;`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_order_idx\` ON \`payload_locked_documents_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_parent_idx\` ON \`payload_locked_documents_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_path_idx\` ON \`payload_locked_documents_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_realizace_id_idx\` ON \`payload_locked_documents_rels\` (\`realizace_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_media_id_idx\` ON \`payload_locked_documents_rels\` (\`media_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_poptavky_id_idx\` ON \`payload_locked_documents_rels\` (\`poptavky_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_prilohy_id_idx\` ON \`payload_locked_documents_rels\` (\`prilohy_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_users_id_idx\` ON \`payload_locked_documents_rels\` (\`users_id\`);`)
}
