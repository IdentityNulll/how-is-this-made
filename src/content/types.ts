/**
 * Shared content types.
 *
 * All educational content lives in /src/content as plain data, separate from
 * presentation. Components only render it. Every important claim should carry
 * a `refs` entry pointing at a source in references.ts.
 */

export type RefId = string;

export interface Reference {
  id: RefId;
  title: string;
  author?: string;
  year?: string;
  url?: string;
  /** "primary" = written by the people involved / official spec or docs. */
  kind: "primary" | "docs" | "overview";
}

/** A paragraph of explanation. `simplified` flags a teaching model, not the real mechanism. */
export interface Paragraph {
  text: string;
  simplified?: boolean;
}

export type Accent = "coral" | "yellow" | "violet" | "mint" | "blue" | "ink";
