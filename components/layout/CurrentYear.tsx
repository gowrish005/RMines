"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/**
 * Year is read in the browser only, so the static prerender never bakes in a
 * stale date (and Cache Components' prerender stays deterministic).
 */
export function CurrentYear() {
  const year = useSyncExternalStore(
    subscribe,
    () => new Date().getFullYear(),
    () => null,
  );
  return <span>{year ?? ""}</span>;
}
