"use client";
/**
 * The visitor's chosen temple, shared by every section (nav switch, hero status, plans, booking,
 * floating WhatsApp, visit). A tiny external store: persisted in localStorage, synced across tabs.
 */
import { useSyncExternalStore } from "react";
import { branches, DEFAULT_BRANCH, type Branch, type BranchId } from "./content";

const KEY = "iron-temple-branch";
const EVENT = "iron:branch";

const read = (): BranchId => {
  try {
    const v = localStorage.getItem(KEY);
    return v === "dalanwala" || v === "sahastradhara" ? v : DEFAULT_BRANCH;
  } catch {
    return DEFAULT_BRANCH;
  }
};

function subscribe(cb: () => void) {
  const onStorage = (e: StorageEvent) => e.key === KEY && cb();
  window.addEventListener(EVENT, cb);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(EVENT, cb);
    window.removeEventListener("storage", onStorage);
  };
}

export function setBranch(id: BranchId) {
  try {
    localStorage.setItem(KEY, id);
  } catch {
    /* storage blocked: the event still updates this tab */
  }
  window.dispatchEvent(new Event(EVENT));
}

/** Current branch id (DEFAULT_BRANCH during SSR). */
export function useBranchId(): BranchId {
  return useSyncExternalStore(subscribe, read, () => DEFAULT_BRANCH);
}

export function useBranch(): Branch {
  return branches[useBranchId()];
}
