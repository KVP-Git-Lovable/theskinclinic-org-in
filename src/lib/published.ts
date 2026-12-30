// Posts published from the clinic app's Blog Agent ("Publish to Website"). They are read with the
// clinic database's public key, which can only see posts that are live. If it cannot be reached,
// the journal shows the articles written into this site and nothing else changes.
import { Sparkles } from "lucide-react";
import type { Block, BlogPost } from "@/lib/blog";
import { BLOG_POSTS } from "@/lib/blog";

const URL_BASE = "https://brdrkhgfbbrgdkzdfbpr.supabase.co/rest/v1/blog_published";
// Public by design: the same key is shipped to every visitor of the clinic app.
const PUBLIC_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJyZHJraGdmYmJyZ2RremRmYnByIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzMwMDg5ODMsImV4cCI6MjA4ODU4NDk4M30.YXQSBak0orZy5LiMSw3ZGY1m500l8uGdPEaSDnOGwGE";

export interface PublishedRow {
  slug: string;
  title: string;
  category: string;
  author: string;
  excerpt: string;
  seo_title: string;
  seo_description: string;
  intro: string;
  sections: { h?: string; t?: string }[];
  faq: { q?: string; a?: string }[];
  pictures: ({ src: string; alt?: string } | null)[];
  links: { term: string; to: string }[];
  reading_minutes: number;
  first_published_at: string;
}

export async function fetchPublishedRows(filter = ""): Promise<PublishedRow[]> {
  try {
    const res = await fetch(`${URL_BASE}?select=*&is_live=eq.true&order=first_published_at.desc${filter}`, {
      headers: { apikey: PUBLIC_KEY, Authorization: `Bearer ${PUBLIC_KEY}` },
      signal: AbortSignal.timeout(4000),
    });
    return res.ok ? ((await res.json()) as PublishedRow[]) : [];
  } catch {
    return [];
  }
}

export const fetchPublishedRow = async (slug: string) => (await fetchPublishedRows(`&slug=eq.${encodeURIComponent(slug)}`))[0];

/** A piece of a line: plain, bold, and/or a link to a page of this site. */
export interface Span {
  text: string;
  bold?: boolean;
  to?: string;
}

const safeHref = (to: string) => /^(https?:\/\/|\/(?!\/))/i.test(to);

/** Turns lines into spans: **bold**, and each linked word once, on its first mention. */
function spanner(links: PublishedRow["links"]) {
  const left = links.filter((l) => l.term && safeHref(l.to ?? ""));
  const linkUp = (text: string, bold: boolean): Span[] => {
    let best: { at: number; i: number } | null = null;
    left.forEach((l, i) => {
      // Whole words only, so "acne" is not linked inside another word.
      const m = new RegExp(`(^|[^A-Za-z])${l.term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?![A-Za-z])`, "i").exec(text);
      const at = m ? m.index + m[1]!.length : -1;
      if (at >= 0 && (!best || at < best.at)) best = { at, i };
    });
    if (!best) return text ? [{ text, bold }] : [];
    const { at, i } = best as { at: number; i: number };
    const [l] = left.splice(i, 1);
    const end = at + l.term.length;
    return [...(at ? [{ text: text.slice(0, at), bold }] : []), { text: text.slice(at, end), bold, to: l.to }, ...linkUp(text.slice(end), bold)];
  };
  return (line: string): Span[] =>
    line
      .split(/(\*\*[^*]+\*\*)/g)
      .filter(Boolean)
      .flatMap((p) => (p.startsWith("**") && p.endsWith("**") ? linkUp(p.slice(2, -2), true) : linkUp(p, false)));
}

/** The writer's format: blank lines part paragraphs, "- " is a list item, "a | b | c" a table row. */
function blocksOf(text: string, spans: (line: string) => Span[]): Block[] {
  const lines = text.split("\n");
  const out: Block[] = [];
  const isItem = (l: string) => /^- /.test(l);
  const isRow = (l: string) => !isItem(l) && l.includes(" | ");
  let i = 0;
  while (i < lines.length) {
    const l = lines[i]!;
    if (!l.trim()) i += 1;
    else if (isItem(l)) {
      const items: Span[][] = [];
      while (i < lines.length && isItem(lines[i]!)) items.push(spans(lines[i++]!.slice(2)));
      out.push({ type: "list", items });
    } else if (isRow(l)) {
      const rows: string[][] = [];
      while (i < lines.length && isRow(lines[i]!)) rows.push(lines[i++]!.split(" | "));
      out.push({ type: "table", rows });
    } else {
      const para: string[] = [];
      while (i < lines.length && lines[i]!.trim() && !isItem(lines[i]!) && !isRow(lines[i]!)) para.push(lines[i++]!);
      out.push({ type: "rich", spans: spans(para.join(" ")) });
    }
  }
  return out;
}

export function toPost(row: PublishedRow): BlogPost {
  const spans = spanner(row.links ?? []);
  const body: Block[] = blocksOf(row.intro ?? "", spans);
  (row.sections ?? []).forEach((s, i) => {
    if (s.h) body.push({ type: "h", text: s.h });
    body.push(...blocksOf(s.t ?? "", spans));
    const pic = row.pictures?.[i + 1];
    if (pic) body.push({ type: "img", src: pic.src, alt: pic.alt ?? "" });
  });
  const faq = (row.faq ?? []).flatMap((f) => (f.q?.trim() ? [{ q: f.q, a: f.a ?? "" }] : []));
  if (faq.length) body.push({ type: "h", text: "Questions we hear often" }, { type: "faq", items: faq });

  // Without its own description the excerpt is just the opening words, so it is not shown twice.
  const opening = (row.intro ?? "").replace(/\*\*/g, "").trim().startsWith(row.excerpt);
  return {
    slug: row.slug,
    title: row.title,
    excerpt: row.excerpt,
    hideLead: opening,
    category: row.category || "Skin care",
    author: row.author || "The Skin Clinic team",
    // The date in India, as yyyy-mm-dd.
    date: new Date(row.first_published_at).toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" }),
    readingMinutes: row.reading_minutes,
    icon: Sparkles,
    cover: "from-mist via-sage/40 to-ivory",
    image: row.pictures?.[0]?.src,
    body,
  };
}

/** Published posts first (newest first), then the articles written into the site. */
export function allPosts(rows: PublishedRow[]): BlogPost[] {
  const published = rows.map(toPost);
  const taken = new Set(published.map((p) => p.slug));
  return [...published, ...BLOG_POSTS.filter((p) => !taken.has(p.slug))];
}
