"use client";

import { Monitor, Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";
import { useTranslations } from "@/components/i18n";
import { themeStorageKey } from "@/components/theme-script";
import { readStorage, useStoredValue, writeStorage } from "@/lib/storage";

function applyTheme(theme: string) {
  if (theme === "light" || theme === "dark") {
    document.documentElement.dataset.theme = theme;
  } else {
    delete document.documentElement.dataset.theme;
  }
}

export function ThemeSelect() {
  const { theme } = useTranslations();
  const storedTheme = useStoredValue(themeStorageKey);
  const [sessionTheme, setSessionTheme] = useState<string>();
  const preference = sessionTheme ?? storedTheme;
  const value =
    preference === "light" || preference === "dark" ? preference : "system";
  const Icon = value === "system" ? Monitor : value === "dark" ? Moon : Sun;

  useEffect(() => {
    function syncTheme(event: StorageEvent) {
      if (event.key === themeStorageKey || event.key === null) {
        setSessionTheme(undefined);
        applyTheme(readStorage(themeStorageKey));
      }
    }
    window.addEventListener("storage", syncTheme);
    return () => window.removeEventListener("storage", syncTheme);
  }, []);

  return (
    <label className="relative grid size-11 shrink-0 place-items-center rounded-full text-forest hover:bg-sage">
      <Icon size={19} aria-hidden="true" />
      <span className="sr-only">{theme.label}</span>
      <select
        title={theme.label}
        value={value}
        className="absolute inset-0 size-full cursor-pointer appearance-none rounded-full bg-transparent text-transparent [&>option]:bg-surface [&>option]:text-ink"
        onChange={(event) => {
          const next = event.target.value;
          applyTheme(next);
          setSessionTheme(
            writeStorage(themeStorageKey, next) ? undefined : next,
          );
        }}
      >
        <option value="system">{theme.system}</option>
        <option value="light">{theme.light}</option>
        <option value="dark">{theme.dark}</option>
      </select>
    </label>
  );
}
