"use client";
import React, { createContext, useContext, useEffect, useState } from "react";
import { loadData, saveData, SiteData, DEFAULT_DATA, SiteTheme } from "./research-store";

interface DataContextType {
  data: SiteData;
  update: (patch: Partial<SiteData>) => void;
  setTheme: (theme: SiteTheme) => void;
}

const DataContext = createContext<DataContextType>({
  data: DEFAULT_DATA,
  update: () => {},
  setTheme: () => {},
});

export function DataProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<SiteData>(DEFAULT_DATA);

  useEffect(() => {
    const d = loadData();
    setData(d);
    applyTheme(d.theme);
  }, []);

  function update(patch: Partial<SiteData>) {
    setData(prev => {
      const next = { ...prev, ...patch };
      saveData(next);
      if (patch.theme) applyTheme(patch.theme);
      return next;
    });
  }

  function setTheme(theme: SiteTheme) {
    update({ theme });
  }

  return (
    <DataContext.Provider value={{ data, update, setTheme }}>
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  return useContext(DataContext);
}

function applyTheme(theme: SiteTheme) {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  root.style.setProperty("--primary", theme.primary);
  root.style.setProperty("--secondary", theme.secondary);
  root.style.setProperty("--accent", theme.accent);
  // compute light version of primary
  root.style.setProperty("--primary-light", hexToLight(theme.primary));
}

function hexToLight(hex: string): string {
  try {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgba(${r},${g},${b},0.12)`;
  } catch { return "#e8f5e9"; }
}
