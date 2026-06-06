export type BookTheme = "default" | "greek" | "european" | "cosmic";

export type ThemeTokens = {
  bg: string;
  bgSecondary: string;
  fg: string;
  fgMuted: string;
  accent: string;
  accentSecondary: string;
  card: string;
  cardBorder: string;
  glow: string;
  displayFont: string;
};

export const themes: Record<BookTheme, ThemeTokens> = {
  default: {
    bg: "#0a0a0f",
    bgSecondary: "#12121a",
    fg: "#e8e8f0",
    fgMuted: "#8888a0",
    accent: "#7dd3fc",
    accentSecondary: "#38bdf8",
    card: "rgba(255, 255, 255, 0.04)",
    cardBorder: "rgba(255, 255, 255, 0.1)",
    glow: "rgba(125, 211, 252, 0.25)",
    displayFont: "var(--font-prompt)",
  },
  greek: {
    bg: "#1a2838",
    bgSecondary: "#243448",
    fg: "#f5f0e8",
    fgMuted: "#c4b8a8",
    accent: "#c9a227",
    accentSecondary: "#8b6914",
    card: "rgba(245, 240, 232, 0.08)",
    cardBorder: "rgba(201, 162, 39, 0.35)",
    glow: "rgba(201, 162, 39, 0.3)",
    displayFont: "var(--font-cormorant)",
  },
  european: {
    bg: "#1e1a24",
    bgSecondary: "#2a2230",
    fg: "#f2ebe0",
    fgMuted: "#b8a898",
    accent: "#6b1d2a",
    accentSecondary: "#b8860b",
    card: "rgba(242, 235, 224, 0.07)",
    cardBorder: "rgba(107, 29, 42, 0.4)",
    glow: "rgba(184, 134, 11, 0.25)",
    displayFont: "var(--font-playfair)",
  },
  cosmic: {
    bg: "#0d0a1a",
    bgSecondary: "#15102a",
    fg: "#e8e0ff",
    fgMuted: "#a89cc8",
    accent: "#a855f7",
    accentSecondary: "#3b82f6",
    card: "rgba(168, 85, 247, 0.08)",
    cardBorder: "rgba(168, 85, 247, 0.3)",
    glow: "rgba(168, 85, 247, 0.35)",
    displayFont: "var(--font-orbitron)",
  },
};

export function applyThemeToDocument(theme: BookTheme) {
  const tokens = themes[theme];
  const root = document.documentElement;
  root.setAttribute("data-theme", theme);
  root.style.setProperty("--bg", tokens.bg);
  root.style.setProperty("--bg-secondary", tokens.bgSecondary);
  root.style.setProperty("--fg", tokens.fg);
  root.style.setProperty("--fg-muted", tokens.fgMuted);
  root.style.setProperty("--accent", tokens.accent);
  root.style.setProperty("--accent-secondary", tokens.accentSecondary);
  root.style.setProperty("--card", tokens.card);
  root.style.setProperty("--card-border", tokens.cardBorder);
  root.style.setProperty("--glow", tokens.glow);
  root.style.setProperty("--display-font", tokens.displayFont);
}
