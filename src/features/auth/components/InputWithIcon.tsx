import type { InputHTMLAttributes, ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

type InputWithIconProps = InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
  icon: LucideIcon;
  trailing?: ReactNode;
};

export function InputWithIcon({
  label,
  icon: Icon,
  trailing,
  className = "",
  ...inputProps
}: InputWithIconProps) {
  return (
    <div className="space-y-2">
      {label && (
        <label htmlFor={inputProps.id} className="text-sm font-bold text-text">
          {label}
        </label>
      )}
      <div className="relative">
        <Icon
          aria-hidden="true"
          className="absolute left-4 top-1/2 size-5 -translate-y-1/2 text-primary"
        />
        <input
          {...inputProps}
          className={`h-13 w-full rounded-xl border border-border bg-surface pl-12 pr-4 text-sm text-text outline-none transition placeholder:text-text-subtle focus:border-primary focus:ring-4 focus:ring-primary/15 ${className}`}
        />
        {trailing}
      </div>
    </div>
  );
}
