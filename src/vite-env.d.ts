/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Base URL of the backend API in production (e.g. https://api.example.com). Empty in dev (uses the Vite proxy). */
  readonly VITE_API_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
