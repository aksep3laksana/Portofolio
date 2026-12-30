"use client";

import { useTheme } from "next-themes";
import type { ReactNode } from "react";

import Aurora from "../backgrounds/aurora";

export function PageBackdrop(): ReactNode {
  const { resolvedTheme } = useTheme();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-225 overflow-hidden"
    >
      <Aurora
        colorStops={["#6328ef", "#00af8e", "#009dda"]}
        lightMode={resolvedTheme !== "dark"}
      />
    </div>
  );
}
