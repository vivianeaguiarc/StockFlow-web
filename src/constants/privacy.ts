export const COOKIE_CONSENT_STORAGE_KEY = "stockflow_cookie_consent";

export type CookieConsentStatus = "accepted" | "rejected";

/** Registro local de consentimento — preparado para analytics futuro (desativado por padrão). */
export type CookieConsentRecord = {
  status: CookieConsentStatus;
  /** Reservado para integração futura; permanece false nesta versão. */
  analyticsEnabled: boolean;
  updatedAt: string;
};
