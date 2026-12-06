/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_WHATSAPP_NUMBER?: string
  readonly VITE_LEADS_ENDPOINT?: string
  readonly VITE_LEADS_TOKEN?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
