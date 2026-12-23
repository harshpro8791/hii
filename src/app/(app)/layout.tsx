"use client";

import { useEffect, useState, type ReactNode } from "react";
import { AppProvider } from "@/components/store";
import { Shell } from "@/components/shell";
import { Spinner } from "@/components/ui";
import { installLocalApi, loadState } from "@/lib/local-api";
import type { AppState } from "@/lib/types";

export default function AppLayout({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppState | null>(null);

  useEffect(() => {
    installLocalApi();
    setState(loadState());
  }, []);

  if (!state) return <div className="flex justify-center py-20"><Spinner /></div>;
  return (
    <AppProvider initial={state}>
      <Shell>{children}</Shell>
    </AppProvider>
  );
}
