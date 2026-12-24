"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import {
  disposeCursor,
  initCursor,
  updateConfig,
  updateCursor,
  type IpadCursorConfig,
} from "ipad-cursor";

const FINE_POINTER_QUERY = "(pointer: fine)";
const ROUTE_UPDATE_DELAY_MS = 50;

function hasFinePointer(): boolean {
  return window.matchMedia(FINE_POINTER_QUERY).matches;
}

function createCursorConfig(isDark: boolean): IpadCursorConfig {
  return {
    adsorptionStrength: 12,
    blockPadding: "auto",
    enableAutoTextCursor: true,
    enableAutoUpdateCursor: true,
    enableLighting: true,
    enableMouseDownEffect: true,
    normalStyle: {
      durationBase: 220,
      durationPosition: 75,
      background: isDark ? "rgba(230, 228, 223, 0.3)" : "rgba(36, 33, 30, 0.2)",
      border: isDark
        ? "1px solid rgba(230, 228, 223, 0.22)"
        : "1px solid rgba(36, 33, 30, 0.14)",
    },
    blockStyle: {
      durationBase: 240,
      durationPosition: 80,
      background: isDark
        ? "rgba(230, 228, 223, 0.12)"
        : "rgba(36, 33, 30, 0.07)",
      border: isDark
        ? "1px solid rgba(230, 228, 223, 0.16)"
        : "1px solid rgba(36, 33, 30, 0.09)",
    },
    textStyle: {
      durationBase: 180,
      durationPosition: 60,
      background: isDark
        ? "rgba(230, 228, 223, 0.65)"
        : "rgba(36, 33, 30, 0.65)",
    },
  };
}

export function IpadCursor() {
  const pathname = usePathname();
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    if (!hasFinePointer()) return;

    initCursor(createCursorConfig(resolvedTheme === "dark"));
    return () => {
      disposeCursor();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!hasFinePointer()) return;

    updateConfig(createCursorConfig(resolvedTheme === "dark"));
  }, [resolvedTheme]);

  useEffect(() => {
    if (!hasFinePointer()) return;

    const timer = window.setTimeout(() => {
      updateCursor();
    }, ROUTE_UPDATE_DELAY_MS);

    return () => window.clearTimeout(timer);
  }, [pathname]);

  return null;
}
