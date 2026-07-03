"use client";

import * as React from "react";

/**
 * SSR-safe localStorage state. Returns the initial value on the server and
 * during the first client render, then hydrates from localStorage after mount
 * (so it never causes a hydration mismatch). `hydrated` tells consumers when
 * the persisted value is available.
 */
export function useLocalStorage<T>(
  key: string,
  initialValue: T
): [T, (value: T | ((prev: T) => T)) => void, boolean] {
  const [value, setValue] = React.useState<T>(initialValue);
  const [hydrated, setHydrated] = React.useState(false);

  React.useEffect(() => {
    let stored: T | undefined;
    try {
      const item = window.localStorage.getItem(key);
      if (item != null) stored = JSON.parse(item) as T;
    } catch {
      // ignore malformed/unavailable storage
    }
    // Intentional: hydrate React state from localStorage once, after mount.
    /* eslint-disable react-hooks/set-state-in-effect */
    if (stored !== undefined) setValue(stored);
    setHydrated(true);
    /* eslint-enable react-hooks/set-state-in-effect */
  }, [key]);

  const set = React.useCallback(
    (next: T | ((prev: T) => T)) => {
      setValue((prev) => {
        const resolved =
          typeof next === "function" ? (next as (p: T) => T)(prev) : next;
        try {
          window.localStorage.setItem(key, JSON.stringify(resolved));
        } catch {
          // ignore write failures (private mode, quota)
        }
        return resolved;
      });
    },
    [key]
  );

  return [value, set, hydrated];
}
