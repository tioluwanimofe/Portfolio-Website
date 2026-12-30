import { Hono } from "hono";
import { handle } from "hono/netlify";
import { drizzle } from "drizzle-orm/libsql";
import { createClient } from "@libsql/client";
import { posts } from "../../src/api/database/schema";
import { eq, desc } from "drizzle-orm";

function getDb() {
  const url = process.env.TURSO_DATABASE_URL;
  const authToken = process.env.TURSO_AUTH_TOKEN;
  if (!url) {
    throw new Error("TURSO_DATABASE_URL not set");
  }
  const client = createClient({ url, authToken });
  return drizzle(client);
}

const app = new Hono().basePath("/api");

// ── Auth ──────────────────────────────────────────────────────────
app.post("/auth/login", async (c) => {
  const { password } = await c.req.json<{ password: string }>();
  const adminPassword = process.env.ADMIN_PASSWORD;
  if (adminPassword && password === adminPassword) {
    return c.json({ ok: true, token: btoa(`admin:${adminPassword}`) });
  }
  return c.json({ ok: false, error: "Invalid password" }, 401);
});

function isAuthorized(c: any): boolean {
  const auth = c.req.header("Authorization");
  if (!auth || !auth.startsWith("Bearer ")) return false;
  try {
    const decoded = atob(auth.slice(7));
    const adminPassword = process.env.ADMIN_PASSWORD;
    return !!adminPassword && decoded === `admin:${adminPassword}`;
  } catch {
    return false;
  }
}

// ── Posts ─────────────────────────────────────────────────────────
app.get("/posts", async (c) => {
  try {
    const db = getDb();
    const allPosts = await db
      .select()
      .from(posts)
      .where(eq(posts.published, true))
      .orderBy(desc(posts.createdAt));
    return c.json(allPosts);
  } catch {
    return c.json([]);
  }
});

app.get("/posts/all", async (c) => {
  if (!isAuthorized(c)) return c.json({ error: "Unauthorized" }, 401);
  try {
    const db = getDb();
    const allPosts = await db.select().from(posts).orderBy(desc(posts.createdAt));
    return c.json(allPosts);
  } catch {
    return c.json([]);
  }
});

app.get("/posts/:slug", async (c) => {
  const slug = c.req.param("slug");
  try {
    const db = getDb();
    const [post] = await db.select().from(posts).where(eq(posts.slug, slug));
    if (!post) return c.json({ error: "Not found" }, 404);
    return c.json(post);
  } catch {
    return c.json({ error: "Not found" }, 404);
  }
});

app.post("/posts", async (c) => {
  if (!isAuthorized(c)) return c.json({ error: "Unauthorized" }, 401);
  const body = await c.req.json<{
    title: string;
    excerpt: string;
    body: string;
    tags: string;
    published: boolean;
  }>();
  const slug =
    body.title
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, "")
      .trim()
      .replace(/\s+/g, "-")
      .slice(0, 80) +
    "-" +
    Date.now().toString(36);

  const db = getDb();
  const [created] = await db
    .insert(posts)
    .values({ ...body, slug })
    .returning();
  return c.json(created, 201);
});

app.put("/posts/:id", async (c) => {
  if (!isAuthorized(c)) return c.json({ error: "Unauthorized" }, 401);
  const id = parseInt(c.req.param("id"));
  const body = await c.req.json<{
    title?: string;
    excerpt?: string;
    body?: string;
    tags?: string;
    published?: boolean;
  }>();
  const db = getDb();
  const [updated] = await db
    .update(posts)
    .set({ ...body, updatedAt: new Date() })
    .where(eq(posts.id, id))
    .returning();
  if (!updated) return c.json({ error: "Not found" }, 404);
  return c.json(updated);
});

app.delete("/posts/:id", async (c) => {
  if (!isAuthorized(c)) return c.json({ error: "Unauthorized" }, 401);
  const id = parseInt(c.req.param("id"));
  const db = getDb();
  await db.delete(posts).where(eq(posts.id, id));
  return c.json({ ok: true });
});

export default handle(app);
