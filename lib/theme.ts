export type ThemePreference = "system" | "light" | "dark";

export const THEME_STORAGE_KEY = "cartograph-theme";

export function resolveTheme(
  preference: ThemePreference,
  systemDark: boolean,
): "light" | "dark" {
  if (preference === "light") return "light";
  if (preference === "dark") return "dark";
  return systemDark ? "dark" : "light";
}
