import React, { useId, useState } from "react";
import type { Price } from "../data/prices";
import { useEditMode } from "./editMode";
import { EditDialog, PenButton } from "./EditDialog";
import { savePrice } from "./drafts";

// Pen on a price card. Renders nothing outside edit mode (/admin/priser,
// which requires login), so customers never see it.
export const PriceEditor: React.FC<{ price: Price }> = ({ price }) => {
  const editMode = useEditMode();
  const [open, setOpen] = useState(false);
  if (!editMode) return null;

  return (
    <>
      <PenButton label={`Ändra pris: ${price.title}`} onClick={() => setOpen(true)} />
      {open && <PriceDialog price={price} onClose={() => setOpen(false)} />}
    </>
  );
};

const PriceDialog: React.FC<{ price: Price; onClose: () => void }> = ({ price, onClose }) => {
  const id = useId();
  const [value, setValue] = useState(price.price_text);

  return (
    <EditDialog
      title={`Pris för ${price.title.toLowerCase()}`}
      dirty={value !== price.price_text}
      onSave={() => savePrice(price.id, value.trim())}
      onClose={onClose}
    >
      <div className="admin-field">
        <label htmlFor={id}>Pris</label>
        <input
          id={id}
          required
          pattern=".*\S.*"
          title="Skriv ett pris"
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />
      </div>
    </EditDialog>
  );
};
