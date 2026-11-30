import React, { useId, useRef, useState } from "react";
import { Paragraphs } from "./RichText";

type Marker = "**" | "*" | "__";

const FORMATS: { marker: Marker; label: string; key: string; icon: React.ReactNode }[] = [
  { marker: "**", label: "Fetstil", key: "b", icon: <strong>F</strong> },
  { marker: "*", label: "Kursiv", key: "i", icon: <em>K</em> },
  { marker: "__", label: "Understruken", key: "u", icon: <u>U</u> },
];

// The formats a run of markers such as "***__" stands for. Stars are counted,
// because *, ** and *** (both) look alike.
function parseMarkers(run: string): Set<Marker> {
  const stars = run.replace(/_/g, "").length;
  const active = new Set<Marker>();
  if (stars >= 2) active.add("**");
  if (stars % 2 === 1) active.add("*");
  if (run.includes("__")) active.add("__");
  return active;
}

// Adds https:// when missing. Returns null when it is not a web address.
function toWebAddress(input: string): string | null {
  const trimmed = input.trim();
  if (!trimmed) return null;
  try {
    const url = new URL(/^[a-z]+:/i.test(trimmed) ? trimmed : `https://${trimmed}`);
    if (!/^https?:$/.test(url.protocol) || !url.hostname.includes(".")) return null;
    return url.href.replace(/\(/g, "%28").replace(/\)/g, "%29"); // ")" ends the markup
  } catch {
    return null;
  }
}

// Text area with formatting buttons and a live preview. The text is stored
// with the small markup that RichText.tsx renders.
export const FormattedTextField: React.FC<{
  label: string;
  value: string;
  onChange: (value: string) => void;
}> = ({ label, value, onChange }) => {
  const id = useId();
  const ref = useRef<HTMLTextAreaElement>(null);
  // Selected range while the link form is open, otherwise null.
  const [linkRange, setLinkRange] = useState<{ start: number; end: number } | null>(null);
  const [linkText, setLinkText] = useState("");
  const [linkAddress, setLinkAddress] = useState("");
  const [linkError, setLinkError] = useState(false);

  // Replaces a range and selects part of the result. insertText keeps Ctrl+Z
  // working; setRangeText is the fallback.
  const replace = (
    start: number,
    end: number,
    text: string,
    selectStart: number,
    selectEnd: number
  ) => {
    const el = ref.current;
    if (!el) return;
    el.focus();
    el.setSelectionRange(start, end);
    if (!document.execCommand("insertText", false, text)) {
      el.setRangeText(text, start, end, "end");
      onChange(el.value);
    }
    el.setSelectionRange(selectStart, selectEnd);
  };

  const toggleFormat = (marker: Marker) => {
    const el = ref.current;
    if (!el) return;
    const text = el.value;
    let { selectionStart: start, selectionEnd: end } = el;
    // Leave surrounding spaces and already typed markers out of the selection.
    while (start < end && /[\s*_]/.test(text[start])) start++;
    while (end > start && /[\s*_]/.test(text[end - 1])) end--;

    const n = marker.length;
    if (start === end) {
      replace(start, end, `${marker}text${marker}`, start + n, start + n + 4);
      return;
    }
    const selected = text.slice(start, end);

    // The markup works per line, so wrap every line by itself.
    if (selected.includes("\n")) {
      const wrapped = selected
        .split("\n")
        .map((line) => (line.trim() ? `${marker}${line.trim()}${marker}` : line))
        .join("\n");
      replace(start, end, wrapped, start, start + wrapped.length);
      return;
    }

    // Read the formats already around the selection, flip one, write them back.
    const before = /[*_]*$/.exec(text.slice(0, start))?.[0] ?? "";
    const after = /^[*_]*/.exec(text.slice(end))?.[0] ?? "";
    const matching = [...before].reverse().join("") === after;
    const active = matching ? parseMarkers(before) : new Set<Marker>();
    if (!active.delete(marker)) active.add(marker);
    const prefix = FORMATS.map((f) => f.marker).filter((m) => active.has(m)).join("");
    const suffix = [...prefix].reverse().join("");
    const from = matching ? start - before.length : start;
    const to = matching ? end + after.length : end;
    const selectFrom = from + prefix.length;
    replace(from, to, prefix + selected + suffix, selectFrom, selectFrom + selected.length);
  };

  const openLink = () => {
    const el = ref.current;
    if (!el) return;
    const { selectionStart: start, selectionEnd: end } = el;
    const selected = el.value.slice(start, end);
    const isAddress = /^https?:\/\/\S+$/.test(selected.trim());
    setLinkText(isAddress ? "" : selected.replace(/\s+/g, " ").trim());
    setLinkAddress(isAddress ? selected.trim() : "");
    setLinkError(false);
    setLinkRange({ start, end });
  };

  const closeLink = () => {
    setLinkRange(null);
    ref.current?.focus();
  };

  const insertLink = () => {
    const href = toWebAddress(linkAddress);
    if (!href || !linkRange) {
      setLinkError(true);
      return;
    }
    const text = linkText.replace(/[[\]]/g, "").trim() || linkAddress.trim();
    const markup = `[${text}](${href})`;
    const caret = linkRange.start + markup.length;
    replace(linkRange.start, linkRange.end, markup, caret, caret);
    setLinkRange(null);
  };

  const handleTextKeyDown = (e: React.KeyboardEvent) => {
    if (!(e.ctrlKey || e.metaKey) || e.altKey || e.shiftKey) return;
    const format = FORMATS.find((f) => f.key === e.key.toLowerCase());
    if (!format) return;
    e.preventDefault();
    toggleFormat(format.marker);
  };

  // Enter adds the link instead of saving the post; Escape closes only this.
  const handleLinkKeyDown = (e: React.KeyboardEvent) => {
    if (e.key !== "Enter" && e.key !== "Escape") return;
    if (e.key === "Enter" && e.target instanceof HTMLButtonElement) return;
    e.preventDefault();
    if (e.key === "Enter") insertLink();
    else closeLink();
  };

  return (
    <div className="admin-field">
      <label htmlFor={id}>{label}</label>

      <div className="format-bar" role="group" aria-label="Formatera texten">
        {FORMATS.map((f) => (
          <button
            key={f.marker}
            type="button"
            className="format-bar__button"
            title={`${f.label} (Ctrl+${f.key.toUpperCase()})`}
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => toggleFormat(f.marker)}
          >
            <span aria-hidden="true">{f.icon}</span> {f.label}
          </button>
        ))}
        <button
          type="button"
          className="format-bar__button"
          aria-expanded={linkRange !== null}
          onMouseDown={(e) => e.preventDefault()}
          onClick={linkRange ? closeLink : openLink}
        >
          <span aria-hidden="true">🔗</span> Länk
        </button>
      </div>

      {linkRange && (
        <div className="format-link" role="group" aria-label="Lägg till länk" onKeyDown={handleLinkKeyDown}>
          <label htmlFor={`${id}-address`}>Adress</label>
          <input
            id={`${id}-address`}
            autoFocus
            inputMode="url"
            placeholder="www.exempel.se"
            value={linkAddress}
            aria-invalid={linkError}
            onChange={(e) => {
              setLinkAddress(e.target.value);
              setLinkError(false);
            }}
          />
          <label htmlFor={`${id}-linktext`}>Text som visas (valfritt)</label>
          <input
            id={`${id}-linktext`}
            value={linkText}
            onChange={(e) => setLinkText(e.target.value)}
          />
          {linkError && (
            <p className="admin-message admin-message--error" role="alert">
              Skriv en webbadress, till exempel www.exempel.se.
            </p>
          )}
          <div className="edit-dialog__actions">
            <button type="button" className="format-bar__button" onClick={insertLink}>
              Lägg till länk
            </button>
            <button type="button" className="booking-popup__close" onClick={closeLink}>
              Avbryt länk
            </button>
          </div>
        </div>
      )}

      <textarea
        ref={ref}
        id={id}
        required
        rows={8}
        value={value}
        onFocus={() => setLinkRange(null)} // the range is stale once the text is edited
        aria-describedby={`${id}-hint`}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={handleTextKeyDown}
      />
      <p id={`${id}-hint`} className="edit-dialog__hint edit-dialog__hint--field">
        Markera text och tryck på en knapp. <kbd>Enter</kbd> ger ny rad, en tom rad ger nytt
        stycke.
      </p>

      {value.trim() && (
        <div className="format-preview" role="group" aria-label="Förhandsvisning av texten">
          <span className="format-preview__label">Så här ser det ut</span>
          <Paragraphs text={value} className="news-card__text" />
        </div>
      )}
    </div>
  );
};
