import {
  COOKIE_CONSENT_STORAGE_KEY,
  type CookieConsentRecord,
  type CookieConsentStatus,
} from "@/constants/privacy";

export const COOKIE_CONSENT_CHANGE_EVENT = "stockflow:cookie-consent-change";

function getStorage(): Storage | null {
  if (typeof window === "undefined") return null;
  return window.localStorage;
}

export function subscribeCookieConsent(onStoreChange: () => void): () => void {
  const notify = onStoreChange;

  window.addEventListener("storage", notify);
  window.addEventListener(COOKIE_CONSENT_CHANGE_EVENT, notify);

  return () => {
    window.removeEventListener("storage", notify);
    window.removeEventListener(COOKIE_CONSENT_CHANGE_EVENT, notify);
  };
}

/** Snapshot primitivo e estável para useSyncExternalStore. */
export function getCookieConsentSnapshot(): CookieConsentStatus | "unset" {
  const record = getCookieConsent();
  return record?.status ?? "unset";
}

export function getCookieConsent(): CookieConsentRecord | null {
  const storage = getStorage();
  if (!storage) return null;

  const raw = storage.getItem(COOKIE_CONSENT_STORAGE_KEY);
  if (!raw) return null;

  try {
    const parsed = JSON.parse(raw) as CookieConsentRecord;

    if (parsed.status !== "accepted" && parsed.status !== "rejected") {
      return null;
    }

    return parsed;
  } catch {
    storage.removeItem(COOKIE_CONSENT_STORAGE_KEY);
    return null;
  }
}

export function saveCookieConsent(status: CookieConsentStatus): CookieConsentRecord {
  const record: CookieConsentRecord = {
    status,
    analyticsEnabled: false,
    updatedAt: new Date().toISOString(),
  };

  const storage = getStorage();
  storage?.setItem(COOKIE_CONSENT_STORAGE_KEY, JSON.stringify(record));
  window.dispatchEvent(new Event(COOKIE_CONSENT_CHANGE_EVENT));

  return record;
}
