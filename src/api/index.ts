import { Hono } from "hono";
import { drizzle } from "drizzle-orm/d1";
import { posts } from "./database/schema";
import { eq, desc } from "drizzle-orm";

type Bindings = {
  DB: D1Database;
  ADMIN_PASSWORD: string;
};

const app = new Hono<{ Bindings: Bindings }>();

// ── Auth ──────────────────────────────────────────────────────────
app.post("/api/auth/login", async (c) => {
  const { password } = await c.req.json<{ password: string }>();
  const adminPassword = c.env.ADMIN_PASSWORD || "";
  if (adminPassword && password === adminPassword) {
    return c.json({ ok: true, token: btoa(`admin:${adminPassword}`) });
  }
  return c.json({ ok: false, error: "Invalid password" }, 401);
});

// middleware helper
function getAdminPassword(c: any): string {
  return c.env?.ADMIN_PASSWORD || "";
}

function isAuthorized(c: any): boolean {
  const auth = c.req.header("Authorization");
  if (!auth || !auth.startsWith("Bearer ")) return false;
  try {
    const decoded = atob(auth.slice(7));
    const adminPassword = getAdminPassword(c);
    return !!adminPassword && decoded === `admin:${adminPassword}`;
  } catch {
    return false;
  }
}

// ── Posts ─────────────────────────────────────────────────────────
app.get("/api/posts", async (c) => {
  const db = drizzle(c.env.DB);
  const allPosts = await db
    .select()
    .from(posts)
    .where(eq(posts.published, true))
    .orderBy(desc(posts.createdAt));
  return c.json(allPosts);
});

app.get("/api/posts/all", async (c) => {
  if (!isAuthorized(c)) return c.json({ error: "Unauthorized" }, 401);
  const db = drizzle(c.env.DB);
  const allPosts = await db.select().from(posts).orderBy(desc(posts.createdAt));
  return c.json(allPosts);
});

app.get("/api/posts/:slug", async (c) => {
  const slug = c.req.param("slug");
  const db = drizzle(c.env.DB);
  const [post] = await db.select().from(posts).where(eq(posts.slug, slug));
  if (!post) return c.json({ error: "Not found" }, 404);
  return c.json(post);
});

app.post("/api/posts", async (c) => {
  if (!isAuthorized(c)) return c.json({ error: "Unauthorized" }, 401);
  const body = await c.req.json<{
    title: string;
    excerpt: string;
    body: string;
    tags: string;
    published: boolean;
  }>();
  const slug = body.title
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .slice(0, 80) + "-" + Date.now().toString(36);

  const db = drizzle(c.env.DB);
  const [created] = await db
    .insert(posts)
    .values({ ...body, slug })
    .returning();
  return c.json(created, 201);
});

app.put("/api/posts/:id", async (c) => {
  if (!isAuthorized(c)) return c.json({ error: "Unauthorized" }, 401);
  const id = parseInt(c.req.param("id"));
  const body = await c.req.json<{
    title?: string;
    excerpt?: string;
    body?: string;
    tags?: string;
    published?: boolean;
  }>();
  const db = drizzle(c.env.DB);
  const [updated] = await db
    .update(posts)
    .set({ ...body, updatedAt: new Date() })
    .where(eq(posts.id, id))
    .returning();
  if (!updated) return c.json({ error: "Not found" }, 404);
  return c.json(updated);
});

app.delete("/api/posts/:id", async (c) => {
  if (!isAuthorized(c)) return c.json({ error: "Unauthorized" }, 401);
  const id = parseInt(c.req.param("id"));
  const db = drizzle(c.env.DB);
  await db.delete(posts).where(eq(posts.id, id));
  return c.json({ ok: true });
});

export default app;
