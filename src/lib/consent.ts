"use client";

import { useSyncExternalStore } from "react";

/**
 * Consentement aux cookies (loi camerounaise n° 2024/017 sur les données personnelles).
 * Le site ne dépose aucun cookie de suivi. Seuls des contenus externes (Google Maps)
 * peuvent en déposer : ils ne se chargent qu'après accord.
 * Pour ajouter un outil de mesure d'audience plus tard : ajouter une catégorie ici.
 */
export type ConsentCategories = { externes: boolean };
export type Consent = { version: 1; date: string; categories: ConsentCategories };

const KEY = "sati-consent";
const OPEN_EVENT = "sati:open-cookie-settings";
const listeners = new Set<() => void>();

let cachedRaw: string | null | undefined;
let cachedValue: Consent | null = null;

function read(): Consent | null {
  let raw: string | null = null;
  try {
    raw = localStorage.getItem(KEY);
  } catch {
    return null;
  }
  if (raw === cachedRaw) return cachedValue;
  cachedRaw = raw;
  try {
    const parsed = raw ? (JSON.parse(raw) as Consent) : null;
    // Le choix est redemandé au bout de 12 mois.
    const fresh = parsed && Date.now() - Date.parse(parsed.date) < 365 * 24 * 3600 * 1000;
    cachedValue = parsed?.version === 1 && fresh ? parsed : null;
  } catch {
    cachedValue = null;
  }
  return cachedValue;
}

export function saveConsent(categories: ConsentCategories) {
  const value: Consent = { version: 1, date: new Date().toISOString(), categories };
  try {
    localStorage.setItem(KEY, JSON.stringify(value));
  } catch {
    /* navigation privée : le choix vaut pour la session */
  }
  listeners.forEach((l) => l());
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  const onStorage = (e: StorageEvent) => e.key === KEY && cb();
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", onStorage);
  };
}

/** undefined = rendu serveur (inconnu), null = aucun choix encore, sinon le choix. */
export function useConsent(): Consent | null | undefined {
  return useSyncExternalStore(subscribe, read, () => undefined);
}

export function openCookieSettings() {
  window.dispatchEvent(new Event(OPEN_EVENT));
}

export function onOpenCookieSettings(cb: () => void) {
  window.addEventListener(OPEN_EVENT, cb);
  return () => window.removeEventListener(OPEN_EVENT, cb);
}
