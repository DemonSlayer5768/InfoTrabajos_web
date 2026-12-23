import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/hooks/useTheme";

type ThemeMode = "LIGHT" | "DARK";

type ThemeToggleProps = {
  theme?: ThemeMode;
  onChange?: (theme: ThemeMode) => void;
  disabled?: boolean;
};

export function ThemeToggle({
  theme: selectedTheme,
  onChange,
  disabled = false,
}: ThemeToggleProps = {}) {
  const { theme: contextTheme, toggle } = useTheme();
  const theme =
    selectedTheme ?? (contextTheme === "light" ? "LIGHT" : "DARK");
  const nextTheme = theme === "DARK" ? "LIGHT" : "DARK";

  return (
    <button
      type="button"
      onClick={() => (onChange ? onChange(nextTheme) : toggle())}
      disabled={disabled}
      aria-label={`Activar tema ${nextTheme === "LIGHT" ? "claro" : "oscuro"}`}
      aria-pressed={theme === "LIGHT"}
      className="cursor-pointer inline-flex items-center justify-center rounded-lg border border-border bg-surface p-2 text-text transition-colors hover:bg-surface-2"
    >
      {theme === "DARK" ? (
        <Sun aria-hidden="true" size={18} />
      ) : (
        <Moon aria-hidden="true" size={18} />
      )}
    </button>
  );
}
