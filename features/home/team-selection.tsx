"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { DEFAULT_AGENT_ID } from "./content";

type TeamSelection = { selected: string; select(id: string): void };

const TeamSelectionContext = createContext<TeamSelection | null>(null);

/** Shares the selected agent between the WaveOffice floor view and Meet the team. */
export function TeamSelectionProvider({ children }: { children: ReactNode }) {
  const [selected, select] = useState(DEFAULT_AGENT_ID);
  return (
    <TeamSelectionContext.Provider value={{ selected, select }}>
      {children}
    </TeamSelectionContext.Provider>
  );
}

export function useTeamSelection(): TeamSelection {
  const value = useContext(TeamSelectionContext);
  if (!value)
    throw new Error("useTeamSelection requires TeamSelectionProvider");
  return value;
}
