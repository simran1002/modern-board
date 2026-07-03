"use client";

import * as React from "react";
import { useLocalStorage } from "@/hooks/use-local-storage";

type Personalization = {
  hydrated: boolean;
  saved: string[];
  applied: string[];
  skills: string[];
  isSaved: (id: string) => boolean;
  toggleSaved: (id: string) => void;
  isApplied: (id: string) => boolean;
  markApplied: (id: string) => void;
  setSkills: (skills: string[]) => void;
};

const Ctx = React.createContext<Personalization | null>(null);

export function PersonalizationProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [saved, setSaved, h1] = useLocalStorage<string[]>("jb:saved", []);
  const [applied, setApplied, h2] = useLocalStorage<string[]>("jb:applied", []);
  const [skills, setSkillsRaw, h3] = useLocalStorage<string[]>("jb:skills", []);

  const value = React.useMemo<Personalization>(
    () => ({
      hydrated: h1 && h2 && h3,
      saved,
      applied,
      skills,
      isSaved: (id) => saved.includes(id),
      toggleSaved: (id) =>
        setSaved((prev) =>
          prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
        ),
      isApplied: (id) => applied.includes(id),
      markApplied: (id) =>
        setApplied((prev) => (prev.includes(id) ? prev : [...prev, id])),
      setSkills: (next) =>
        setSkillsRaw(
          Array.from(new Set(next.map((s) => s.trim()).filter(Boolean)))
        ),
    }),
    [saved, applied, skills, h1, h2, h3, setSaved, setApplied, setSkillsRaw]
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function usePersonalization(): Personalization {
  const ctx = React.useContext(Ctx);
  if (!ctx)
    throw new Error(
      "usePersonalization must be used within a PersonalizationProvider"
    );
  return ctx;
}
