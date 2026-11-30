import React, { useId, useState } from "react";
import { useEditMode } from "./editMode";
import { EditDialog, PenButton } from "./EditDialog";
import { FormattedTextField } from "./FormattedTextField";
import { compressImage } from "./compressImage";
import { deletePost, savePost, type Post } from "./drafts";

// Without `post`: the "Nytt inlägg" button. With `post`: the pen on that post.
// Renders nothing outside edit mode (/admin/nyheter, which requires login).
export const PostEditor: React.FC<{ post?: Post }> = ({ post }) => {
  const editMode = useEditMode();
  const [open, setOpen] = useState(false);
  if (!editMode) return null;

  return (
    <>
      {post ? (
        <PenButton label={`Redigera: ${post.title}`} onClick={() => setOpen(true)} />
      ) : (
        <button type="button" className="booking-button" onClick={() => setOpen(true)}>
          Nytt inlägg
        </button>
      )}
      {open && <PostDialog post={post} onClose={() => setOpen(false)} />}
    </>
  );
};

// Hides a post from customers, or shows it again. Only in edit mode.
export const ArchiveButton: React.FC<{ post: Post }> = ({ post }) => {
  const editMode = useEditMode();
  if (!editMode) return null;

  return (
    <button
      type="button"
      className="booking-popup__close news-card__archive"
      aria-label={`${post.archived ? "Visa inlägget igen" : "Arkivera"}: ${post.title}`}
      onClick={() => savePost({ ...post, archived: !post.archived })}
    >
      {post.archived ? "Visa inlägget igen" : "Arkivera"}
    </button>
  );
};

type Values = Pick<Post, "title" | "text" | "image" | "imageAlt">;

const PostDialog: React.FC<{ post?: Post; onClose: () => void }> = ({ post, onClose }) => {
  const id = useId();
  const initial: Values = post ?? { title: "", text: "", image: "", imageAlt: "" };
  const [values, setValues] = useState(initial);
  const [imageError, setImageError] = useState<string | null>(null);

  const set = (changes: Partial<Values>) => setValues((v) => ({ ...v, ...changes }));
  const dirty =
    values.title !== initial.title ||
    values.text !== initial.text ||
    values.image !== initial.image ||
    values.imageAlt !== initial.imageAlt;

  const handleSave = () =>
    savePost({
      id: post?.id ?? crypto.randomUUID(),
      createdAt: post?.createdAt ?? new Date().toISOString(),
      title: values.title.trim(),
      text: values.text.trim(),
      archived: post?.archived,
      image: values.image,
      imageAlt: values.image ? values.imageAlt.trim() : "",
    });

  const handleFile = async (file: File | undefined) => {
    if (!file) return;
    try {
      setImageError(null);
      set({ image: await compressImage(file) });
    } catch {
      setImageError("Kunde inte läsa bilden. Prova en annan fil (JPG eller PNG).");
    }
  };

  return (
    <EditDialog
      title={post ? "Redigera inlägg" : "Nytt inlägg"}
      dirty={dirty}
      onSave={handleSave}
      onClose={onClose}
      onDelete={post && (() => deletePost(post.id))}
    >
      <div className="admin-field">
        <label htmlFor={`${id}-title`}>Rubrik</label>
        <input
          id={`${id}-title`}
          required
          pattern=".*\S.*"
          title="Skriv en rubrik"
          value={values.title}
          onChange={(e) => set({ title: e.target.value })}
        />
      </div>

      <FormattedTextField
        label="Text"
        value={values.text}
        onChange={(text) => set({ text })}
      />

      <fieldset className="admin-field edit-dialog__image">
        <legend>Bild (valfritt)</legend>
        {values.image && <img src={values.image} alt="" className="edit-dialog__preview" />}
        <label htmlFor={`${id}-file`}>{values.image ? "Byt bild" : "Välj bild"}</label>
        <input
          id={`${id}-file`}
          type="file"
          accept="image/*"
          onChange={(e) => void handleFile(e.target.files?.[0])}
        />
        {imageError && (
          <p className="admin-message admin-message--error" role="alert">
            {imageError}
          </p>
        )}
        {values.image && (
          <>
            <label htmlFor={`${id}-alt`}>Beskrivning av bilden (för skärmläsare)</label>
            <input
              id={`${id}-alt`}
              value={values.imageAlt}
              onChange={(e) => set({ imageAlt: e.target.value })}
            />
            <button
              type="button"
              className="booking-popup__close edit-dialog__remove-image"
              onClick={() => set({ image: "", imageAlt: "" })}
            >
              Ta bort bilden
            </button>
          </>
        )}
      </fieldset>
    </EditDialog>
  );
};
