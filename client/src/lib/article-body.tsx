import type { ReactNode } from "react";
import { Link } from "wouter";

/** [teks](/halaman) menjadi link dan **teks** menjadi tebal. Link hanya ke halaman sendiri atau https. */
function inline(text: string): ReactNode[] {
  return text.split(/(\[[^\]]+\]\((?:\/|https:\/\/)[^)\s]*\)|\*\*[^*]+\*\*)/g).map((part, index) => {
    const link = /^\[([^\]]+)\]\(([^)\s]+)\)$/.exec(part);
    if (link) {
      const internal = link[2].startsWith("/") && !link[2].startsWith("//");
      return internal ? (
        <Link key={index} href={link[2]} className="text-link">
          {link[1]}
        </Link>
      ) : (
        <a key={index} href={link[2]} target="_blank" rel="noopener noreferrer" className="text-link">
          {link[1]}
        </a>
      );
    }
    const bold = /^\*\*([^*]+)\*\*$/.exec(part);
    return bold ? <strong key={index}>{bold[1]}</strong> : part;
  });
}

const TEXT = "mb-5 text-[17px] leading-[1.75] text-foreground/85";

/** Isi artikel: paragraf dipisah baris kosong, "## " untuk subjudul, "- " untuk daftar. */
export function ArticleBody({ content }: { content: string }) {
  const blocks = content.replace(/\r\n?/g, "\n").split(/\n{2,}|\n(?=## )|(?<=^## .*)\n/m);
  return (
    <>
      {blocks
        .map((block) => block.trim())
        .filter(Boolean)
        .map((block, index) => {
          if (block.startsWith("## ")) {
            return (
              <h2 key={index} className="mb-3 mt-10 font-serif font-normal text-[1.75rem] leading-snug text-brand">
                {inline(block.slice(3))}
              </h2>
            );
          }
          const lines = block.split("\n");
          if (lines.every((line) => line.startsWith("- "))) {
            return (
              <ul key={index} className={`${TEXT} list-disc space-y-2 pl-6 marker:text-brand-orange`}>
                {lines.map((line, n) => (
                  <li key={n}>{inline(line.slice(2))}</li>
                ))}
              </ul>
            );
          }
          return (
            <p key={index} className={`${TEXT} whitespace-pre-line`}>
              {inline(block)}
            </p>
          );
        })}
    </>
  );
}
