import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

const THEME_STORAGE_KEY = "lb_theme";
const THEME_EVENT = "lb-theme-change";

type ThemeMode = "light" | "dark";

function readInitialTheme(): ThemeMode {
  if (typeof document !== "undefined" && document.documentElement.classList.contains("dark")) {
    return "dark";
  }
  try {
    if (typeof window !== "undefined" && window.localStorage.getItem(THEME_STORAGE_KEY) === "dark") {
      return "dark";
    }
  } catch {
    // localStorage indisponível
  }
  return "light";
}

function syncDocumentTheme(mode: ThemeMode) {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  if (mode === "dark") {
    root.classList.add("dark");
  } else {
    root.classList.remove("dark");
  }
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) {
    metaTheme.setAttribute("content", mode === "dark" ? "#080d18" : "#ffffff");
  }
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, mode);
  } catch {
    // localStorage indisponível
  }
  try {
    window.dispatchEvent(new CustomEvent<ThemeMode>(THEME_EVENT, { detail: mode }));
  } catch {
    // ignore
  }
}

interface ThemeToggleProps {
  compact?: boolean;
  className?: string;
}

export function ThemeToggle({ compact = false, className = "" }: ThemeToggleProps) {
  const [theme, setTheme] = useState<ThemeMode>("light");

  useEffect(() => {
    const initial = readInitialTheme();
    setTheme(initial);
    syncDocumentTheme(initial);

    const onThemeChange = (e: Event) => {
      const detail = (e as CustomEvent<ThemeMode>).detail;
      if (detail === "light" || detail === "dark") {
        setTheme(detail);
      } else {
        setTheme(readInitialTheme());
      }
    };
    window.addEventListener(THEME_EVENT, onThemeChange);
    return () => window.removeEventListener(THEME_EVENT, onThemeChange);
  }, []);

  const toggleTheme = () => {
    const next: ThemeMode = theme === "dark" ? "light" : "dark";
    setTheme(next);
    syncDocumentTheme(next);
  };

  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Ativar tema claro estilo Google" : "Ativar tema escuro"}
      title={isDark ? "Mudar para tema claro estilo Google" : "Mudar para tema escuro"}
      className={`inline-flex items-center justify-center gap-1.5 rounded-full border transition-colors ${
        compact
          ? "px-2.5 py-1 text-[11px] font-bold"
          : "px-3 py-1.5 text-xs font-semibold"
      } ${className || "border-line-strong bg-panel text-text hover:border-accent hover:text-accent"}`}
    >
      {isDark ? (
        <>
          <Sun className="w-3.5 h-3.5 text-amber-400 shrink-0" aria-hidden="true" />
          <span>Claro</span>
        </>
      ) : (
        <>
          <Moon className="w-3.5 h-3.5 text-accent shrink-0" aria-hidden="true" />
          <span>Escuro</span>
        </>
      )}
    </button>
  );
}
