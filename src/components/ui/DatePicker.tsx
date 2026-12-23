import {
  CalendarDays,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";

interface DatePickerProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  hint?: string;
  disabled?: boolean;
}

const weekdays = ["lu", "ma", "mi", "ju", "vi", "sá", "do"];
const monthFormatter = new Intl.DateTimeFormat("es-MX", {
  month: "long",
  year: "numeric",
});
const dateFormatter = new Intl.DateTimeFormat("es-MX", {
  day: "numeric",
  month: "long",
  year: "numeric",
});

function createDate(year: number, month: number, day: number) {
  const date = new Date(0);
  date.setFullYear(year, month, day);
  date.setHours(0, 0, 0, 0);
  return date;
}

function parseDate(value: string) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return null;

  const [, year, month, day] = match.map(Number);
  const date = createDate(year, month - 1, day);

  return date.getFullYear() === year &&
    date.getMonth() === month - 1 &&
    date.getDate() === day
    ? date
    : null;
}

function formatValue(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function formatDisplay(date: Date | null) {
  if (!date) return "";
  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  return `${day}/${month}/${date.getFullYear()}`;
}

function isSameDay(first: Date | null, second: Date) {
  if (!first) return false;
  return (
    first.getFullYear() === second.getFullYear() &&
    first.getMonth() === second.getMonth() &&
    first.getDate() === second.getDate()
  );
}

export function DatePicker({
  label,
  value,
  onChange,
  hint,
  disabled = false,
}: DatePickerProps) {
  const selectedDate = parseDate(value);
  const [isOpen, setIsOpen] = useState(false);
  const [yearSelectionOpen, setYearSelectionOpen] = useState(false);
  const [visibleMonth, setVisibleMonth] = useState(() => {
    const initialDate = parseDate(value) ?? new Date();
    return createDate(initialDate.getFullYear(), initialDate.getMonth(), 1);
  });
  const [yearRangeStart, setYearRangeStart] = useState(() => {
    const initialDate = parseDate(value) ?? new Date();
    return Math.floor(initialDate.getFullYear() / 10) * 10;
  });
  const pickerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const inputId = useId();
  const calendarId = useId();
  const today = new Date();
  const monthStart = createDate(
    visibleMonth.getFullYear(),
    visibleMonth.getMonth(),
    1,
  );
  const firstDayOffset = (monthStart.getDay() + 6) % 7;
  const calendarDays = Array.from({ length: 42 }, (_, index) =>
    createDate(
      visibleMonth.getFullYear(),
      visibleMonth.getMonth(),
      index - firstDayOffset + 1,
    ),
  );
  const years = Array.from({ length: 10 }, (_, index) => yearRangeStart + index);

  useEffect(() => {
    if (!isOpen) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (!pickerRef.current?.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [isOpen]);

  const openCalendar = () => {
    if (disabled) return;
    const initialDate = selectedDate ?? new Date();
    setVisibleMonth(
      createDate(initialDate.getFullYear(), initialDate.getMonth(), 1),
    );
    setYearRangeStart(Math.floor(initialDate.getFullYear() / 10) * 10);
    setYearSelectionOpen(false);
    setIsOpen(true);
  };

  const selectDate = (date: Date) => {
    onChange(formatValue(date));
    setIsOpen(false);
    inputRef.current?.focus();
  };

  const moveMonth = (amount: number) => {
    setVisibleMonth(
      createDate(
        visibleMonth.getFullYear(),
        visibleMonth.getMonth() + amount,
        1,
      ),
    );
  };

  const navigate = (amount: number) => {
    if (yearSelectionOpen) {
      setYearRangeStart((rangeStart) => rangeStart + amount * 10);
      return;
    }
    moveMonth(amount);
  };

  const selectYear = (year: number) => {
    setVisibleMonth(
      createDate(year, visibleMonth.getMonth(), 1),
    );
    setYearSelectionOpen(false);
  };

  return (
    <div className="form-field">
      <label className="field-label" htmlFor={inputId}>
        {label}
      </label>
      <div className="date-picker-control" ref={pickerRef}>
        <input
          ref={inputRef}
          id={inputId}
          className="date-picker-input"
          type="text"
          value={formatDisplay(selectedDate)}
          placeholder="DD/MM/AAAA"
          readOnly
          disabled={disabled}
          aria-haspopup="dialog"
          aria-expanded={isOpen}
          aria-controls={calendarId}
          onClick={openCalendar}
          onKeyDown={(event) => {
            if (event.key === "Escape") setIsOpen(false);
            if (
              !isOpen &&
              ["ArrowDown", "Enter", " "].includes(event.key)
            ) {
              event.preventDefault();
              openCalendar();
            }
          }}
        />
        <button
          className="date-picker-trigger"
          type="button"
          aria-label={isOpen ? "Cerrar calendario" : "Abrir calendario"}
          aria-expanded={isOpen}
          aria-controls={calendarId}
          disabled={disabled}
          onClick={() => (isOpen ? setIsOpen(false) : openCalendar())}
        >
          <CalendarDays size={16} aria-hidden="true" />
        </button>
        {isOpen && (
          <div
            id={calendarId}
            className="date-picker-popover"
            role="dialog"
            aria-label={`Seleccionar ${label.toLowerCase()}`}
            onKeyDown={(event) => {
              if (event.key === "Escape") {
                setIsOpen(false);
                inputRef.current?.focus();
              }
            }}
          >
            <div className="date-picker-header">
              <button
                className="date-picker-nav"
                type="button"
                aria-label={yearSelectionOpen ? "Década anterior" : "Mes anterior"}
                onClick={() => navigate(-1)}
              >
                <ChevronLeft size={17} aria-hidden="true" />
              </button>
              <button
                className="date-picker-month"
                type="button"
                aria-label={
                  yearSelectionOpen
                    ? "Volver al calendario"
                    : "Seleccionar año"
                }
                aria-expanded={yearSelectionOpen}
                onClick={() => {
                  if (!yearSelectionOpen) {
                    setYearRangeStart(
                      Math.floor(visibleMonth.getFullYear() / 10) * 10,
                    );
                  }
                  setYearSelectionOpen((isYearSelectionOpen) => !isYearSelectionOpen);
                }}
              >
                {yearSelectionOpen
                  ? `${yearRangeStart}–${yearRangeStart + 9}`
                  : monthFormatter.format(visibleMonth)}
                <ChevronDown
                  className={yearSelectionOpen ? "is-expanded" : ""}
                  size={14}
                  aria-hidden="true"
                />
              </button>
              <button
                className="date-picker-nav"
                type="button"
                aria-label={
                  yearSelectionOpen ? "Década siguiente" : "Mes siguiente"
                }
                onClick={() => navigate(1)}
              >
                <ChevronRight size={17} aria-hidden="true" />
              </button>
            </div>
            {yearSelectionOpen ? (
              <div className="date-picker-year-grid">
                {years.map((year) => (
                  <button
                    className={`date-picker-year-option ${
                      year === visibleMonth.getFullYear() ? "is-selected" : ""
                    }`}
                    key={year}
                    type="button"
                    aria-pressed={year === visibleMonth.getFullYear()}
                    onClick={() => selectYear(year)}
                  >
                    {year}
                  </button>
                ))}
              </div>
            ) : (
              <div className="date-picker-grid">
                {weekdays.map((weekday) => (
                  <span className="date-picker-weekday" key={weekday}>
                    {weekday}
                  </span>
                ))}
                {calendarDays.map((date) => {
                  const isCurrentMonth =
                    date.getMonth() === visibleMonth.getMonth();
                  const isSelected = isSameDay(selectedDate, date);
                  const isToday = isSameDay(today, date);

                  return (
                    <button
                      className={[
                        "date-picker-day",
                        isCurrentMonth ? "" : "is-outside-month",
                        isSelected ? "is-selected" : "",
                        isToday ? "is-today" : "",
                      ]
                        .filter(Boolean)
                        .join(" ")}
                      key={formatValue(date)}
                      type="button"
                      aria-label={dateFormatter.format(date)}
                      aria-pressed={isSelected}
                      aria-current={isToday ? "date" : undefined}
                      onClick={() => selectDate(date)}
                    >
                      {date.getDate()}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>
      {hint && <span className="field-hint">{hint}</span>}
    </div>
  );
}
