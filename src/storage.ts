import type { BusinessDoc, SavedDoc } from "./types";

const DOCS_KEY = "orb.savedDocs.v1";
const CURRENT_KEY = "orb.currentDoc.v1";

export function loadSavedDocs(): SavedDoc[] {
  try {
    const raw = localStorage.getItem(DOCS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as SavedDoc[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function persistSavedDocs(docs: SavedDoc[]): void {
  localStorage.setItem(DOCS_KEY, JSON.stringify(docs));
}

export function loadCurrentDoc(): BusinessDoc | null {
  try {
    const raw = localStorage.getItem(CURRENT_KEY);
    return raw ? (JSON.parse(raw) as BusinessDoc) : null;
  } catch {
    return null;
  }
}

export function persistCurrentDoc(doc: BusinessDoc): void {
  localStorage.setItem(CURRENT_KEY, JSON.stringify(doc));
}
