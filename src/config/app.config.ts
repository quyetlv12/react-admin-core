export const appConfig = {
  name: import.meta.env.VITE_APP_NAME ?? 'Admin Core',
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL ?? 'https://api.example.com',
  defaultPageSize: 8,
  storageKeys: {
    accessToken: 'admin_core_access_token',
    session: 'admin_core_session',
    theme: 'admin_core_theme',
  },
} as const
