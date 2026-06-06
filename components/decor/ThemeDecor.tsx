"use client";

import { useBookTheme } from "@/components/providers/BookThemeProvider";
import { EuropeanPattern } from "./EuropeanPattern";
import { GreekPattern } from "./GreekPattern";
import { StarField } from "./StarField";

export function ThemeDecor() {
  const { theme } = useBookTheme();

  switch (theme) {
    case "greek":
      return <GreekPattern />;
    case "european":
      return <EuropeanPattern />;
    case "cosmic":
      return <StarField />;
    default:
      return (
        <div
          className="pointer-events-none fixed inset-0 z-0 grid-bg opacity-40"
          aria-hidden
        />
      );
  }
}
