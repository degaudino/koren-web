import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-sqlite'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.run(sql`CREATE TABLE \`realizace\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`nazev\` text NOT NULL,
  	\`popis\` text,
  	\`typ\` text NOT NULL,
  	\`drevo\` text,
  	\`podnoz\` text,
  	\`rozmery\` text,
  	\`misto\` text,
  	\`zobrazit\` integer DEFAULT true,
  	\`poradi\` numeric DEFAULT 100,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL
  );
  `)
  await db.run(sql`CREATE INDEX \`realizace_updated_at_idx\` ON \`realizace\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`realizace_created_at_idx\` ON \`realizace\` (\`created_at\`);`)
  await db.run(sql`CREATE TABLE \`realizace_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`media_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`realizace\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`media_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`realizace_rels_order_idx\` ON \`realizace_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`realizace_rels_parent_idx\` ON \`realizace_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`realizace_rels_path_idx\` ON \`realizace_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`realizace_rels_media_id_idx\` ON \`realizace_rels\` (\`media_id\`);`)
  await db.run(sql`CREATE TABLE \`media\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`alt\` text NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`url\` text,
  	\`thumbnail_u_r_l\` text,
  	\`filename\` text,
  	\`mime_type\` text,
  	\`filesize\` numeric,
  	\`width\` numeric,
  	\`height\` numeric,
  	\`focal_x\` numeric,
  	\`focal_y\` numeric,
  	\`sizes_thumbnail_url\` text,
  	\`sizes_thumbnail_width\` numeric,
  	\`sizes_thumbnail_height\` numeric,
  	\`sizes_thumbnail_mime_type\` text,
  	\`sizes_thumbnail_filesize\` numeric,
  	\`sizes_thumbnail_filename\` text,
  	\`sizes_card_url\` text,
  	\`sizes_card_width\` numeric,
  	\`sizes_card_height\` numeric,
  	\`sizes_card_mime_type\` text,
  	\`sizes_card_filesize\` numeric,
  	\`sizes_card_filename\` text,
  	\`sizes_large_url\` text,
  	\`sizes_large_width\` numeric,
  	\`sizes_large_height\` numeric,
  	\`sizes_large_mime_type\` text,
  	\`sizes_large_filesize\` numeric,
  	\`sizes_large_filename\` text,
  	\`sizes_hero_url\` text,
  	\`sizes_hero_width\` numeric,
  	\`sizes_hero_height\` numeric,
  	\`sizes_hero_mime_type\` text,
  	\`sizes_hero_filesize\` numeric,
  	\`sizes_hero_filename\` text
  );
  `)
  await db.run(sql`CREATE INDEX \`media_updated_at_idx\` ON \`media\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`media_created_at_idx\` ON \`media\` (\`created_at\`);`)
  await db.run(sql`CREATE UNIQUE INDEX \`media_filename_idx\` ON \`media\` (\`filename\`);`)
  await db.run(sql`CREATE INDEX \`media_sizes_thumbnail_sizes_thumbnail_filename_idx\` ON \`media\` (\`sizes_thumbnail_filename\`);`)
  await db.run(sql`CREATE INDEX \`media_sizes_card_sizes_card_filename_idx\` ON \`media\` (\`sizes_card_filename\`);`)
  await db.run(sql`CREATE INDEX \`media_sizes_large_sizes_large_filename_idx\` ON \`media\` (\`sizes_large_filename\`);`)
  await db.run(sql`CREATE INDEX \`media_sizes_hero_sizes_hero_filename_idx\` ON \`media\` (\`sizes_hero_filename\`);`)
  await db.run(sql`CREATE TABLE \`poptavky\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`stav\` text DEFAULT 'nova' NOT NULL,
  	\`poznamka\` text,
  	\`jmeno\` text NOT NULL,
  	\`email\` text NOT NULL,
  	\`telefon\` text,
  	\`typ_stolu\` text,
  	\`rozmery\` text,
  	\`zprava\` text,
  	\`priloha_id\` integer,
  	\`souhlas\` integer,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	FOREIGN KEY (\`priloha_id\`) REFERENCES \`prilohy\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX \`poptavky_priloha_idx\` ON \`poptavky\` (\`priloha_id\`);`)
  await db.run(sql`CREATE INDEX \`poptavky_updated_at_idx\` ON \`poptavky\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`poptavky_created_at_idx\` ON \`poptavky\` (\`created_at\`);`)
  await db.run(sql`CREATE TABLE \`prilohy\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`url\` text,
  	\`thumbnail_u_r_l\` text,
  	\`filename\` text,
  	\`mime_type\` text,
  	\`filesize\` numeric,
  	\`width\` numeric,
  	\`height\` numeric,
  	\`focal_x\` numeric,
  	\`focal_y\` numeric
  );
  `)
  await db.run(sql`CREATE INDEX \`prilohy_updated_at_idx\` ON \`prilohy\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`prilohy_created_at_idx\` ON \`prilohy\` (\`created_at\`);`)
  await db.run(sql`CREATE UNIQUE INDEX \`prilohy_filename_idx\` ON \`prilohy\` (\`filename\`);`)
  await db.run(sql`CREATE TABLE \`users_sessions\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`created_at\` text,
  	\`expires_at\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`users_sessions_order_idx\` ON \`users_sessions\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`users_sessions_parent_id_idx\` ON \`users_sessions\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`users\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`jmeno\` text,
  	\`role\` text DEFAULT 'editor' NOT NULL,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`email\` text NOT NULL,
  	\`reset_password_token\` text,
  	\`reset_password_expiration\` text,
  	\`salt\` text,
  	\`hash\` text,
  	\`reset_password_requested_at\` text,
  	\`login_attempts\` numeric DEFAULT 0,
  	\`lock_until\` text
  );
  `)
  await db.run(sql`CREATE INDEX \`users_updated_at_idx\` ON \`users\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`users_created_at_idx\` ON \`users\` (\`created_at\`);`)
  await db.run(sql`CREATE UNIQUE INDEX \`users_email_idx\` ON \`users\` (\`email\`);`)
  await db.run(sql`CREATE TABLE \`payload_kv\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`key\` text NOT NULL,
  	\`data\` text NOT NULL
  );
  `)
  await db.run(sql`CREATE UNIQUE INDEX \`payload_kv_key_idx\` ON \`payload_kv\` (\`key\`);`)
  await db.run(sql`CREATE TABLE \`payload_locked_documents\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`global_slug\` text,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL
  );
  `)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_global_slug_idx\` ON \`payload_locked_documents\` (\`global_slug\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_updated_at_idx\` ON \`payload_locked_documents\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_created_at_idx\` ON \`payload_locked_documents\` (\`created_at\`);`)
  await db.run(sql`CREATE TABLE \`payload_locked_documents_rels\` (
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
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_order_idx\` ON \`payload_locked_documents_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_parent_idx\` ON \`payload_locked_documents_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_path_idx\` ON \`payload_locked_documents_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_realizace_id_idx\` ON \`payload_locked_documents_rels\` (\`realizace_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_media_id_idx\` ON \`payload_locked_documents_rels\` (\`media_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_poptavky_id_idx\` ON \`payload_locked_documents_rels\` (\`poptavky_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_prilohy_id_idx\` ON \`payload_locked_documents_rels\` (\`prilohy_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_locked_documents_rels_users_id_idx\` ON \`payload_locked_documents_rels\` (\`users_id\`);`)
  await db.run(sql`CREATE TABLE \`payload_preferences\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`key\` text,
  	\`value\` text,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL
  );
  `)
  await db.run(sql`CREATE INDEX \`payload_preferences_key_idx\` ON \`payload_preferences\` (\`key\`);`)
  await db.run(sql`CREATE INDEX \`payload_preferences_updated_at_idx\` ON \`payload_preferences\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`payload_preferences_created_at_idx\` ON \`payload_preferences\` (\`created_at\`);`)
  await db.run(sql`CREATE TABLE \`payload_preferences_rels\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`order\` integer,
  	\`parent_id\` integer NOT NULL,
  	\`path\` text NOT NULL,
  	\`users_id\` integer,
  	FOREIGN KEY (\`parent_id\`) REFERENCES \`payload_preferences\`(\`id\`) ON UPDATE no action ON DELETE cascade,
  	FOREIGN KEY (\`users_id\`) REFERENCES \`users\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`payload_preferences_rels_order_idx\` ON \`payload_preferences_rels\` (\`order\`);`)
  await db.run(sql`CREATE INDEX \`payload_preferences_rels_parent_idx\` ON \`payload_preferences_rels\` (\`parent_id\`);`)
  await db.run(sql`CREATE INDEX \`payload_preferences_rels_path_idx\` ON \`payload_preferences_rels\` (\`path\`);`)
  await db.run(sql`CREATE INDEX \`payload_preferences_rels_users_id_idx\` ON \`payload_preferences_rels\` (\`users_id\`);`)
  await db.run(sql`CREATE TABLE \`payload_migrations\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`name\` text,
  	\`batch\` numeric,
  	\`updated_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL,
  	\`created_at\` text DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')) NOT NULL
  );
  `)
  await db.run(sql`CREATE INDEX \`payload_migrations_updated_at_idx\` ON \`payload_migrations\` (\`updated_at\`);`)
  await db.run(sql`CREATE INDEX \`payload_migrations_created_at_idx\` ON \`payload_migrations\` (\`created_at\`);`)
  await db.run(sql`CREATE TABLE \`stranka_onas_cisla\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`hodnota\` text NOT NULL,
  	\`popisek\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`stranka\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`stranka_onas_cisla_order_idx\` ON \`stranka_onas_cisla\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`stranka_onas_cisla_parent_id_idx\` ON \`stranka_onas_cisla\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`stranka_nabidka_polozky\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`nazev\` text NOT NULL,
  	\`popis\` text,
  	\`cena_od\` text,
  	\`obrazek_id\` integer,
  	FOREIGN KEY (\`obrazek_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`stranka\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`stranka_nabidka_polozky_order_idx\` ON \`stranka_nabidka_polozky\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`stranka_nabidka_polozky_parent_id_idx\` ON \`stranka_nabidka_polozky\` (\`_parent_id\`);`)
  await db.run(sql`CREATE INDEX \`stranka_nabidka_polozky_obrazek_idx\` ON \`stranka_nabidka_polozky\` (\`obrazek_id\`);`)
  await db.run(sql`CREATE TABLE \`stranka_postup_kroky\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`nazev\` text NOT NULL,
  	\`popis\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`stranka\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`stranka_postup_kroky_order_idx\` ON \`stranka_postup_kroky\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`stranka_postup_kroky_parent_id_idx\` ON \`stranka_postup_kroky\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`stranka_faq_otazky\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`otazka\` text NOT NULL,
  	\`odpoved\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`stranka\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`stranka_faq_otazky_order_idx\` ON \`stranka_faq_otazky\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`stranka_faq_otazky_parent_id_idx\` ON \`stranka_faq_otazky\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`stranka\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`hero_nadtitulek\` text,
  	\`hero_nadpis\` text NOT NULL,
  	\`hero_text\` text,
  	\`hero_tlacitko\` text DEFAULT 'Chci stůl na míru',
  	\`hero_obrazek_id\` integer,
  	\`onas_nadpis\` text NOT NULL,
  	\`onas_text\` text,
  	\`onas_obrazek_id\` integer,
  	\`nabidka_nadpis\` text NOT NULL,
  	\`nabidka_text\` text,
  	\`realizace_nadpis\` text NOT NULL,
  	\`realizace_text\` text,
  	\`postup_nadpis\` text NOT NULL,
  	\`faq_nadpis\` text NOT NULL,
  	\`kontakt_nadpis\` text NOT NULL,
  	\`kontakt_text\` text,
  	\`kontakt_podekovani\` text DEFAULT 'Díky! Poptávku máme a ozveme se vám do dvou pracovních dnů.',
  	\`updated_at\` text,
  	\`created_at\` text,
  	FOREIGN KEY (\`hero_obrazek_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null,
  	FOREIGN KEY (\`onas_obrazek_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX \`stranka_hero_hero_obrazek_idx\` ON \`stranka\` (\`hero_obrazek_id\`);`)
  await db.run(sql`CREATE INDEX \`stranka_onas_onas_obrazek_idx\` ON \`stranka\` (\`onas_obrazek_id\`);`)
  await db.run(sql`CREATE TABLE \`nastaveni\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`nazev_firmy\` text DEFAULT 'KOŘEN' NOT NULL,
  	\`provozovatel\` text,
  	\`ico\` text,
  	\`telefon\` text,
  	\`email\` text NOT NULL,
  	\`dilna\` text,
  	\`notifikace_email\` text,
  	\`instagram\` text,
  	\`facebook\` text,
  	\`seo_title\` text DEFAULT 'KOŘEN – stoly z masivu na míru' NOT NULL,
  	\`seo_description\` text,
  	\`og_image_id\` integer,
  	\`updated_at\` text,
  	\`created_at\` text,
  	FOREIGN KEY (\`og_image_id\`) REFERENCES \`media\`(\`id\`) ON UPDATE no action ON DELETE set null
  );
  `)
  await db.run(sql`CREATE INDEX \`nastaveni_og_image_idx\` ON \`nastaveni\` (\`og_image_id\`);`)
  await db.run(sql`CREATE TABLE \`zasady_sekce\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`nadpis\` text NOT NULL,
  	\`text\` text NOT NULL,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`zasady\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`zasady_sekce_order_idx\` ON \`zasady_sekce\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`zasady_sekce_parent_id_idx\` ON \`zasady_sekce\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`zasady\` (
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`ucinnost_od\` text,
  	\`updated_at\` text,
  	\`created_at\` text
  );
  `)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.run(sql`DROP TABLE \`realizace\`;`)
  await db.run(sql`DROP TABLE \`realizace_rels\`;`)
  await db.run(sql`DROP TABLE \`media\`;`)
  await db.run(sql`DROP TABLE \`poptavky\`;`)
  await db.run(sql`DROP TABLE \`prilohy\`;`)
  await db.run(sql`DROP TABLE \`users_sessions\`;`)
  await db.run(sql`DROP TABLE \`users\`;`)
  await db.run(sql`DROP TABLE \`payload_kv\`;`)
  await db.run(sql`DROP TABLE \`payload_locked_documents\`;`)
  await db.run(sql`DROP TABLE \`payload_locked_documents_rels\`;`)
  await db.run(sql`DROP TABLE \`payload_preferences\`;`)
  await db.run(sql`DROP TABLE \`payload_preferences_rels\`;`)
  await db.run(sql`DROP TABLE \`payload_migrations\`;`)
  await db.run(sql`DROP TABLE \`stranka_onas_cisla\`;`)
  await db.run(sql`DROP TABLE \`stranka_nabidka_polozky\`;`)
  await db.run(sql`DROP TABLE \`stranka_postup_kroky\`;`)
  await db.run(sql`DROP TABLE \`stranka_faq_otazky\`;`)
  await db.run(sql`DROP TABLE \`stranka\`;`)
  await db.run(sql`DROP TABLE \`nastaveni\`;`)
  await db.run(sql`DROP TABLE \`zasady_sekce\`;`)
  await db.run(sql`DROP TABLE \`zasady\`;`)
}
