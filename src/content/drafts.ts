import { useSyncExternalStore } from "react";
import { PRICES, type Price } from "../data/prices";
import { useEditMode } from "./editMode";

// TEMPORARY storage for Nelly's edits until the backend (Supabase) exists.
//
// Changed prices and news posts are saved in this browser's localStorage and
// are only shown in edit mode (/admin/<page>). Customers see the prices in
// src/data/prices.ts and no posts. When the backend exists: load published
// data in `usePrices` / `usePosts`, and replace the save/delete functions with
// requests to it. The pages do not change.

export type Post = {
  id: string;
  createdAt: string; // ISO date
  title: string;
  text: string;
  image: string; // "" when the post has no image
  imageAlt: string;
  archived?: boolean; // hidden from customers
};

type Drafts = { prices: Record<string, string>; posts: Post[] };

const STORAGE_KEY = "hh-drafts";

function readDrafts(): Drafts {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "{}") as Partial<Drafts>;
    return { prices: saved.prices ?? {}, posts: saved.posts ?? [] };
  } catch {
    return { prices: {}, posts: [] };
  }
}

let drafts: Drafts = readDrafts();
const listeners = new Set<() => void>();

function writeDrafts(next: Drafts) {
  // Throws when storage is full (large images); the caller shows the error.
  localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  drafts = next;
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

const useDrafts = () => useSyncExternalStore(subscribe, () => drafts);

// ---------- Prices ----------

export function usePrices(): Price[] {
  const editMode = useEditMode();
  const { prices } = useDrafts();
  if (!editMode) return PRICES;
  return PRICES.map((p) => ({ ...p, price_text: prices[p.id] ?? p.price_text }));
}

export function savePrice(id: string, priceText: string): void {
  const prices = { ...drafts.prices };
  // Back to the published price means there is nothing left to publish.
  if (PRICES.find((p) => p.id === id)?.price_text === priceText) delete prices[id];
  else prices[id] = priceText;
  writeDrafts({ ...drafts, prices });
}

// ---------- News posts (newest first) ----------

// Edit mode also gets archived posts; customers must never get them.
export function usePosts(): Post[] {
  const editMode = useEditMode();
  const { posts } = useDrafts();
  return editMode ? posts : [];
}

export function savePost(post: Post): void {
  const exists = drafts.posts.some((p) => p.id === post.id);
  const posts = exists
    ? drafts.posts.map((p) => (p.id === post.id ? post : p))
    : [post, ...drafts.posts];
  writeDrafts({ ...drafts, posts });
}

export function deletePost(id: string): void {
  writeDrafts({ ...drafts, posts: drafts.posts.filter((p) => p.id !== id) });
}

// Number of changes customers do not see yet, per edit page.
export function useUnpublished(): Record<string, number> {
  const { prices, posts } = useDrafts();
  return {
    "/admin/priser": Object.keys(prices).length,
    "/admin/nyheter": posts.filter((p) => !p.archived).length,
  };
}
