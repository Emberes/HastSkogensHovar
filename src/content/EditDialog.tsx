import React, { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";

// Round pen button. Place it as a direct child of the element it edits; that
// element becomes the positioning anchor (see .edit-pen in adminpage.css).
export const PenButton: React.FC<{ label: string; onClick: () => void }> = ({ label, onClick }) => (
  <button type="button" className="edit-pen" aria-label={label} title="Redigera" onClick={onClick}>
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
      <path
        d="M4 20h4L19 9l-4-4L4 16v4zM14 6l4 4"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  </button>
);

// Modal form shared by the price and post editors. `onSave` may throw; an
// error is then shown in the dialog and it stays open.
export const EditDialog: React.FC<{
  title: string;
  dirty: boolean;
  onSave: () => void;
  onClose: () => void;
  onDelete?: () => void;
  children: React.ReactNode;
}> = ({ title, dirty, onSave, onClose, onDelete, children }) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const [error, setError] = useState<string | null>(null);

  // Native modal dialog: traps focus and closes on Escape. Focus goes back to
  // the pen afterwards (the dialog is unmounted, so do it by hand).
  useEffect(() => {
    const dialog = dialogRef.current;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    dialog?.showModal();
    return () => {
      dialog?.close();
      previouslyFocused?.focus();
    };
  }, []);

  const requestClose = () => {
    if (!dirty || window.confirm("Du har osparade ändringar. Vill du stänga ändå?")) onClose();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    try {
      onSave();
      onClose();
    } catch {
      setError("Kunde inte spara – bilderna tar för mycket plats i webbläsaren. Prova en mindre bild.");
    }
  };

  // Portal so the page's own CSS does not style the dialog.
  return createPortal(
    <dialog
      ref={dialogRef}
      className="edit-dialog"
      aria-labelledby={titleId}
      onCancel={(e) => {
        // Closing the file picker also fires "cancel", which bubbles up here.
        if (e.target !== e.currentTarget) return;
        e.preventDefault();
        requestClose();
      }}
      onClose={(e) => {
        // The browser may force the dialog shut on a second Escape.
        if (!e.currentTarget.open) onClose();
      }}
    >
      <form onSubmit={handleSubmit} className="edit-dialog__form">
        <h2 id={titleId} className="edit-dialog__title">
          {title}
        </h2>
        {children}
        <p className="edit-dialog__hint">
          Ändringarna sparas bara i den här webbläsaren tills backenden finns. Kunderna ser
          dem inte än.
        </p>
        {error && (
          <p className="admin-message admin-message--error" role="alert">
            {error}
          </p>
        )}
        <div className="edit-dialog__actions">
          <button type="submit" className="booking-button">
            Spara
          </button>
          <button type="button" className="booking-popup__close" onClick={requestClose}>
            Avbryt
          </button>
          {onDelete && (
            <button
              type="button"
              className="booking-popup__close edit-dialog__delete"
              onClick={() => {
                if (window.confirm("Vill du ta bort inlägget? Det går inte att ångra.")) {
                  onDelete();
                  onClose();
                }
              }}
            >
              Ta bort inlägg
            </button>
          )}
        </div>
      </form>
    </dialog>,
    document.body
  );
};
