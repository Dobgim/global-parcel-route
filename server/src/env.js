// Loads server/.env into process.env if present. Imported first, before any
// module that reads configuration. Safe to run when no .env file exists.
try {
  process.loadEnvFile(new URL("../.env", import.meta.url));
} catch {
  // No .env file — fall back to real environment variables / defaults.
}
