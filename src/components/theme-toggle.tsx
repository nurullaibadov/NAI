"use client";

import * as React from "react";
import { Moon, Sun, Monitor } from "lucide-react";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";


export function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  return (
    <div className="flex bg-secondary/50 p-1 rounded-xl border">
      {[
        { id: "light", icon: Sun },
        { id: "dark", icon: Moon },
        { id: "system", icon: Monitor },
      ].map((t) => (
        <button
          key={t.id}
          onClick={() => setTheme(t.id)}
          className={cn(
            "p-2 rounded-lg transition-all",
            theme === t.id ? "bg-card text-primary shadow-sm" : "text-muted-foreground hover:text-foreground"
          )}
          aria-label={`Switch to ${t.id} theme`}
        >
          <t.icon size={16} />
        </button>
      ))}
    </div>
  );
}

