"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { usePathname } from "next/navigation";
import { getBookBySlug } from "@/data/books";
import { applyThemeToDocument, type BookTheme } from "@/lib/themes";

type BookThemeContextValue = {
  theme: BookTheme;
  previewTheme: BookTheme | null;
  setPreviewTheme: (theme: BookTheme | null) => void;
};

const BookThemeContext = createContext<BookThemeContextValue | null>(null);

function resolveThemeFromPath(pathname: string): BookTheme {
  const match = pathname.match(/^\/books\/([^/]+)/);
  if (!match) return "default";
  const book = getBookBySlug(match[1]);
  return book?.theme ?? "default";
}

export function BookThemeProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const routeTheme = useMemo(
    () => resolveThemeFromPath(pathname),
    [pathname],
  );
  const [previewTheme, setPreviewThemeState] = useState<BookTheme | null>(
    null,
  );

  const setPreviewTheme = useCallback((theme: BookTheme | null) => {
    setPreviewThemeState(theme);
  }, []);

  const theme =
    routeTheme !== "default"
      ? routeTheme
      : pathname === "/"
        ? (previewTheme ?? "default")
        : "default";

  useEffect(() => {
    applyThemeToDocument(theme);
  }, [theme]);

  const value = useMemo(
    () => ({ theme, previewTheme, setPreviewTheme }),
    [theme, previewTheme, setPreviewTheme],
  );

  return (
    <BookThemeContext.Provider value={value}>
      {children}
    </BookThemeContext.Provider>
  );
}

export function useBookTheme() {
  const ctx = useContext(BookThemeContext);
  if (!ctx) {
    throw new Error("useBookTheme must be used within BookThemeProvider");
  }
  return ctx;
}
