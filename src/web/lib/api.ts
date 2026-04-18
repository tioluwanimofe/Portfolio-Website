import { authHeaders } from "./auth";

export interface Post {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  body: string;
  tags: string;
  published: boolean;
  createdAt: string | number;
  updatedAt: string | number;
}

export async function getPosts(): Promise<Post[]> {
  const res = await fetch("/api/posts");
  if (!res.ok) return [];
  return res.json();
}

export async function getAllPosts(): Promise<Post[]> {
  const res = await fetch("/api/posts/all", { headers: authHeaders() });
  if (!res.ok) return [];
  return res.json();
}

export async function getPost(slug: string): Promise<Post | null> {
  const res = await fetch(`/api/posts/${slug}`);
  if (!res.ok) return null;
  return res.json();
}

export async function createPost(data: Omit<Post, "id" | "slug" | "createdAt" | "updatedAt">): Promise<Post | null> {
  const res = await fetch("/api/posts", {
    method: "POST",
    headers: { "Content-Type": "application/json", ...authHeaders() },
    body: JSON.stringify(data),
  });
  if (!res.ok) return null;
  return res.json();
}

export async function updatePost(id: number, data: Partial<Post>): Promise<Post | null> {
  const res = await fetch(`/api/posts/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json", ...authHeaders() },
    body: JSON.stringify(data),
  });
  if (!res.ok) return null;
  return res.json();
}

export async function deletePost(id: number): Promise<boolean> {
  const res = await fetch(`/api/posts/${id}`, {
    method: "DELETE",
    headers: authHeaders(),
  });
  return res.ok;
}

export function formatDate(val: string | number): string {
  try {
    const d = typeof val === "number" ? new Date(val * 1000) : new Date(val);
    return d.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
  } catch {
    return String(val);
  }
}
