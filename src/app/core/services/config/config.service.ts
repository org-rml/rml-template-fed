export interface AppConfig {
  apiUrl: string;
}

/**
 * Lê a configuração injetada pelo app-config.js via index.html.
 * Em produção, esse arquivo é gerado pela esteira CI/CD por ambiente.
 * Localmente, o arquivo em public/config/app-config.js é servido como fallback.
 */
export function getAppConfig(): AppConfig {
  return (window as unknown as { appConfig?: AppConfig }).appConfig ?? { apiUrl: '/api' };
}
