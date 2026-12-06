"use client";

import { useSyncExternalStore } from "react";
import { THEME_STORAGE_KEY, resolveTheme, type ThemePreference } from "@/lib/theme";

const options: { value: ThemePreference; label: string }[] = [
  { value: "system", label: "System" },
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
];

function readPreference(): ThemePreference {
  if (typeof window === "undefined") return "system";
  const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
  if (stored === "light" || stored === "dark" || stored === "system") return stored;
  return "system";
}

function applyTheme(preference: ThemePreference) {
  const systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const resolved = resolveTheme(preference, systemDark);
  const root = document.documentElement;
  root.dataset.theme = resolved;
  root.dataset.themePreference = preference;
  root.style.colorScheme = resolved;
}

function subscribe(callback: () => void) {
  const media = window.matchMedia("(prefers-color-scheme: dark)");
  const onStorage = (event: StorageEvent) => {
    if (event.key === THEME_STORAGE_KEY) callback();
  };
  const onChange = () => callback();
  window.addEventListener("storage", onStorage);
  media.addEventListener("change", onChange);
  return () => {
    window.removeEventListener("storage", onStorage);
    media.removeEventListener("change", onChange);
  };
}

export function ThemeControl() {
  const preference = useSyncExternalStore(subscribe, readPreference, () => "system");

  function onChange(next: ThemePreference) {
    window.localStorage.setItem(THEME_STORAGE_KEY, next);
    applyTheme(next);
    window.dispatchEvent(new StorageEvent("storage", { key: THEME_STORAGE_KEY }));
  }

  return (
    <label className="flex items-center gap-2 text-xs text-muted">
      <span className="font-mono">theme</span>
      <select
        aria-label="Theme"
        className="h-7 rounded border border-border bg-surface px-2 font-mono text-xs text-foreground"
        value={preference}
        onChange={(e) => onChange(e.target.value as ThemePreference)}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}
