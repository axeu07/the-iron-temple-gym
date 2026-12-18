"use client";
/**
 * A word in the hero sentence that opens a small listbox ("I want to [build muscle]").
 * Keyboard: Enter/Space/↓ opens; ↑/↓/Home/End move; Enter picks; Escape or Tab closes.
 */
import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";

export type SlotOption<T extends string | number> = { value: T; label: string; note?: string; disabled?: boolean };

export default function Slot<T extends string | number>({ label, value, options, onChange, display }: { label: string; value: T; options: SlotOption<T>[]; onChange: (v: T) => void; display: string }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const id = useId();
  const btn = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const wrap = useRef<HTMLSpanElement>(null);

  const openAt = (i: number) => {
    setActive(i < 0 ? 0 : i);
    setOpen(true);
  };

  useEffect(() => {
    if (!open) return;
    list.current?.focus();
    const away = (e: PointerEvent) => {
      if (!wrap.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", away);
    return () => document.removeEventListener("pointerdown", away);
  }, [open]);

  const pick = (i: number) => {
    const o = options[i];
    if (!o || o.disabled) return;
    onChange(o.value);
    setOpen(false);
    btn.current?.focus();
  };

  const move = (dir: 1 | -1, from = active) => {
    for (let k = 1; k <= options.length; k++) {
      const i = (from + dir * k + options.length) % options.length;
      if (!options[i].disabled) return setActive(i);
    }
  };

  const onListKey = (e: KeyboardEvent) => {
    if (e.key === "Tab") return setOpen(false);
    const act: Record<string, () => void> = {
      ArrowDown: () => move(1),
      ArrowUp: () => move(-1),
      Home: () => move(1, -1),
      End: () => move(-1, options.length),
      Enter: () => pick(active),
      " ": () => pick(active),
      Escape: () => {
        setOpen(false);
        btn.current?.focus();
      },
    };
    const f = act[e.key];
    if (f) {
      e.preventDefault();
      f();
    }
  };

  const current = options.findIndex((o) => o.value === value);

  return (
    <span className="slot-wrap" ref={wrap}>
      <button
        ref={btn}
        type="button"
        className={`slot ${open ? "is-open" : ""}`}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={`${id}-list`}
        aria-label={`${label}: ${display}. Change`}
        onClick={() => (open ? setOpen(false) : openAt(current))}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown" || e.key === "ArrowUp") {
            e.preventDefault();
            openAt(current);
          }
        }}
      >
        <span className="slot__v">{display}</span>
        <svg viewBox="0 0 12 12" aria-hidden className="slot__caret">
          <path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      {open && (
        <ul ref={list} id={`${id}-list`} className="pop" role="listbox" tabIndex={-1} aria-label={label} aria-activedescendant={`${id}-o${active}`} onKeyDown={onListKey}>
          {options.map((o, i) => (
            <li
              key={String(o.value)}
              id={`${id}-o${i}`}
              role="option"
              aria-selected={o.value === value}
              aria-disabled={o.disabled || undefined}
              className={`pop__o ${i === active ? "is-active" : ""}`}
              onPointerEnter={() => !o.disabled && setActive(i)}
              onClick={() => pick(i)}
            >
              <span>{o.label}</span>
              {o.note && <small>{o.note}</small>}
            </li>
          ))}
        </ul>
      )}
    </span>
  );
}
