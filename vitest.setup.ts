// Načte .env (DATABASE_URL, PAYLOAD_SECRET) – vestavěná funkce Node.js, bez balíčku dotenv
try {
  process.loadEnvFile()
} catch {
  // .env chybí – proměnné jsou nastavené jinak (např. v CI)
}
