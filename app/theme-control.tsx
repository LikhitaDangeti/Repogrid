"use client";

import { useSyncExternalStore } from "react";
import { themeKey } from "./theme-preference";

function subscribe(onChange: () => void) {
  window.addEventListener("repogrid-theme", onChange);
  return () => window.removeEventListener("repogrid-theme", onChange);
}

export function ThemeControl() {
  const theme = useSyncExternalStore(
    subscribe,
    () => document.documentElement.dataset.theme ?? "system",
    () => "system",
  );

  return (
    <label className="flex items-center gap-2">
      Theme
      <select
        className="rounded border border-line bg-background px-2 py-1"
        value={theme}
        onChange={({ target }) => {
          document.documentElement.dataset.theme = target.value;
          try {
            localStorage.setItem(themeKey, target.value);
          } catch {
            // The current choice still applies when storage is unavailable.
          }
          window.dispatchEvent(new Event("repogrid-theme"));
        }}
      >
        <option value="system">System</option>
        <option value="light">Light</option>
        <option value="dark">Dark</option>
      </select>
    </label>
  );
}
