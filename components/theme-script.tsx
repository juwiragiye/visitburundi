export const themeStorageKey = "visitburundi-theme";

const initializeTheme = `
try {
  const theme = localStorage.getItem(${JSON.stringify(themeStorageKey)});
  if (theme === "light" || theme === "dark") {
    document.documentElement.dataset.theme = theme;
  }
} catch {}
`;

export function ThemeScript() {
  return <script dangerouslySetInnerHTML={{ __html: initializeTheme }} />;
}
