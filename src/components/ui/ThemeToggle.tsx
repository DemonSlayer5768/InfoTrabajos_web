import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/hooks/useTheme";

export function ThemeToggle() {
  const { theme, toggle } = useTheme();

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={`Activar tema ${theme === "dark" ? "claro" : "oscuro"}`}
      aria-pressed={theme === "light"}
      className="cursor-pointer inline-flex items-center justify-center rounded-lg border border-border bg-surface p-2 text-text transition-colors hover:bg-surface-2"
    >
      {theme === "dark" ? (
        <Sun aria-hidden="true" size={18} />
      ) : (
        <Moon aria-hidden="true" size={18} />
      )}
    </button>
  );
}
