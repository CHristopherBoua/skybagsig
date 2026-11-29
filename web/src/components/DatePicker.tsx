"use client";

import { useEffect, useRef, useState } from "react";
import { DayPicker } from "react-day-picker";
import { fr } from "react-day-picker/locale";
import { format, isValid, parseISO, startOfToday } from "date-fns";

type DatePickerProps = {
  id: string;
  /** ISO date "yyyy-MM-dd" (same format as <input type="date">). */
  value: string;
  onChange: (value: string) => void;
  /** Travel dates cannot be in the past. */
  disablePast?: boolean;
};

export default function DatePicker({ id, value, onChange, disablePast = true }: DatePickerProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  // value comes from sessionStorage: ignore anything that is not a real date.
  const parsed = value ? parseISO(value) : undefined;
  const selected = parsed && isValid(parsed) ? parsed : undefined;
  const label = selected ? format(selected, "EEEE d MMMM yyyy", { locale: fr }) : "Choisir une date";

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div className="sbs-date" ref={rootRef}>
      <button
        id={id}
        ref={buttonRef}
        type="button"
        className={`sbs-date-trigger ${open ? "open" : ""}`}
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
      >
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
          <path d="M5 6h14v14H5zM5 10h14M9 3v4M15 3v4" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
        </svg>
        <span className="sbs-date-value">{label}</span>
      </button>
      {open && (
        <div className="sbs-date-pop" role="dialog" aria-label="Choisir la date du voyage">
          <DayPicker
            mode="single"
            locale={fr}
            selected={selected}
            defaultMonth={selected}
            onSelect={(d) => {
              if (!d) return;
              onChange(format(d, "yyyy-MM-dd"));
              setOpen(false);
              buttonRef.current?.focus();
            }}
            disabled={disablePast ? { before: startOfToday() } : undefined}
            showOutsideDays
            autoFocus
          />
        </div>
      )}
    </div>
  );
}
