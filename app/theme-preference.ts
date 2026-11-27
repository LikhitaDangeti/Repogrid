export const themeKey = "repogrid-theme";

// Apply the stored preference before first paint. CSS resolves system mode.
export const themeScript = `try {
  var theme = localStorage.getItem(${JSON.stringify(themeKey)});
  if (theme === "light" || theme === "dark") document.documentElement.dataset.theme = theme;
} catch {}`;
