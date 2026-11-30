import React from "react";

// Renders the small text markup used in editable content:
//   **fetstil**             -> <strong>
//   *kursiv*                -> <em>
//   __understruken__        -> <u>
//   [länktext](https://...) -> external link
//   https://... or [https://...] -> external link
// Formats can be nested, e.g. **[länk](https://...)**.
// (Line breaks and paragraphs are handled by Lines/Paragraphs below.)
const INLINE =
  /\*\*(.+?)\*\*(?!\*)|__(.+?)__|\*(.+?)\*|\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)|\[(https?:\/\/[^\]\s]+)\]|(https?:\/\/[^\s<>()[\]*]*[^\s<>()[\]*.,!?;:"])/g;

export const Inline: React.FC<{ text: string }> = ({ text }) => {
  const parts: React.ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(INLINE)) {
    const i = m.index ?? 0;
    if (i > last) parts.push(text.slice(last, i));
    if (m[1] !== undefined) {
      parts.push(<strong key={i}><Inline text={m[1]} /></strong>);
    } else if (m[2] !== undefined) {
      parts.push(<u key={i}><Inline text={m[2]} /></u>);
    } else if (m[3] !== undefined) {
      parts.push(<em key={i}><Inline text={m[3]} /></em>);
    } else {
      const href = m[5] ?? m[6] ?? m[7];
      parts.push(
        <a key={i} href={href} target="_blank" rel="noreferrer">
          {m[4] ?? href}
        </a>
      );
    }
    last = i + m[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <>{parts}</>;
};

// Text with line breaks: a single newline becomes <br>.
export const Lines: React.FC<{ text: string }> = ({ text }) => (
  <>
    {text.split("\n").map((line, i) => (
      <React.Fragment key={i}>
        {i > 0 && <br />}
        <Inline text={line} />
      </React.Fragment>
    ))}
  </>
);

// A blank line starts a new <p>.
export const Paragraphs: React.FC<{ text: string; className?: string }> = ({
  text,
  className,
}) => (
  <>
    {text
      .split(/\n\s*\n/)
      .filter((p) => p.trim())
      .map((p, i) => (
        <p key={i} className={className}>
          <Lines text={p.trim()} />
        </p>
      ))}
  </>
);
