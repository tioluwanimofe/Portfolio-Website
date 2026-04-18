import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import { getPosts, getAllPosts, deletePost, formatDate, type Post } from "../lib/api";
import { isLoggedIn } from "../lib/auth";

export default function Blog() {
  const [, navigate] = useLocation();
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [loggedIn, setLoggedIn] = useState(false);
  const [deleting, setDeleting] = useState<number | null>(null);

  useEffect(() => {
    const admin = isLoggedIn();
    setLoggedIn(admin);
    const fetch = admin ? getAllPosts : getPosts;
    fetch().then(data => {
      setPosts(data);
      setLoading(false);
    });
  }, []);

  const handleDelete = async (id: number, title: string) => {
    if (!confirm(`Delete "${title}"?`)) return;
    setDeleting(id);
    const ok = await deletePost(id);
    if (ok) setPosts(prev => prev.filter(p => p.id !== id));
    setDeleting(null);
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", background: "#F5F4F0" }}>
      <Nav />

      {/* Header */}
      <section style={{ background: "#0D0D0F", padding: "4rem 0 3.5rem" }}>
        <div className="max-w-6xl mx-auto px-6">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: "1rem" }}>
            <div>
              <p style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "0.75rem", color: "#F97316", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "0.75rem" }}>Blog</p>
              <h1 style={{ fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: "clamp(2rem, 5vw, 3.5rem)", color: "#F5F4F0", letterSpacing: "-0.02em", marginBottom: "0.75rem" }}>Notes & Projects</h1>
              <p style={{ fontFamily: "DM Sans, sans-serif", fontSize: "1rem", color: "#A0A0A8", maxWidth: "480px", lineHeight: 1.6 }}>
                Writeups on new builds, interesting homework, and things I'm learning.
              </p>
            </div>
            {loggedIn && (
              <button onClick={() => navigate("/blog/new")}
                style={{ background: "#F97316", color: "#fff", fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: "0.875rem", padding: "0.75rem 1.5rem", border: "none", borderRadius: "4px", cursor: "pointer", whiteSpace: "nowrap" }}>
                + New Post
              </button>
            )}
          </div>
        </div>
      </section>

      <section style={{ padding: "4rem 0 5rem", flex: 1 }}>
        <div className="max-w-6xl mx-auto px-6">
          {loading ? (
            <div style={{ display: "flex", justifyContent: "center", padding: "5rem 0" }}>
              <p style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "0.875rem", color: "#6B6B6B" }}>Loading…</p>
            </div>
          ) : posts.length === 0 ? (
            <div style={{ textAlign: "center", padding: "6rem 0" }}>
              <p style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: "1.25rem", color: "#0D0D0F", marginBottom: "0.5rem" }}>No posts yet</p>
              <p style={{ fontFamily: "DM Sans, sans-serif", fontSize: "0.95rem", color: "#6B6B6B" }}>
                {loggedIn ? "Sign in and hit \"+ New Post\" to write your first entry." : "Check back soon — posts coming."}
              </p>
              {loggedIn && (
                <button onClick={() => navigate("/blog/new")}
                  style={{ marginTop: "1.5rem", background: "#F97316", color: "#fff", fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: "0.875rem", padding: "0.75rem 1.5rem", border: "none", borderRadius: "4px", cursor: "pointer" }}>
                  Write First Post
                </button>
              )}
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: "0" }}>
              {posts.map((post, i) => (
                <div key={post.id} style={{ display: "flex", alignItems: "flex-start", gap: "2rem", padding: "2rem 0", borderBottom: i < posts.length - 1 ? "1px solid #E2E1DC" : "none", position: "relative" }}>
                  {/* Draft badge */}
                  {!post.published && (
                    <span style={{ position: "absolute", top: "2rem", right: 0, fontFamily: "JetBrains Mono, monospace", fontSize: "0.65rem", background: "#E8E7E3", color: "#6B6B6B", padding: "2px 8px", borderRadius: "2px", letterSpacing: "0.06em" }}>DRAFT</span>
                  )}

                  {/* Date */}
                  <div style={{ minWidth: "120px", paddingTop: "2px" }}>
                    <p style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "0.75rem", color: "#B0B0B0", lineHeight: 1.4 }}>
                      {formatDate(post.createdAt)}
                    </p>
                  </div>

                  {/* Content */}
                  <div style={{ flex: 1 }}>
                    <Link href={`/blog/${post.slug}`}>
                      <h2 style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: "1.2rem", color: "#0D0D0F", letterSpacing: "-0.01em", cursor: "pointer", marginBottom: "0.4rem", transition: "color 0.15s" }}
                        onMouseEnter={e => (e.target as HTMLElement).style.color = "#F97316"}
                        onMouseLeave={e => (e.target as HTMLElement).style.color = "#0D0D0F"}>
                        {post.title}
                      </h2>
                    </Link>
                    {post.excerpt && (
                      <p style={{ fontFamily: "DM Sans, sans-serif", fontSize: "0.9rem", color: "#6B6B6B", lineHeight: 1.6, marginBottom: "0.75rem", maxWidth: "640px" }}>{post.excerpt}</p>
                    )}
                    {post.tags && (
                      <div style={{ display: "flex", gap: "0.375rem", flexWrap: "wrap" }}>
                        {post.tags.split(",").filter(Boolean).map(tag => (
                          <span key={tag.trim()} style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "0.65rem", color: "#6B6B6B", background: "#F5F4F0", border: "1px solid #E2E1DC", padding: "2px 8px", borderRadius: "2px" }}>{tag.trim()}</span>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Admin actions */}
                  {loggedIn && (
                    <div style={{ display: "flex", gap: "0.5rem", alignItems: "center", paddingTop: "2px" }}>
                      <button onClick={() => navigate(`/blog/edit/${post.id}`)}
                        style={{ fontFamily: "DM Sans, sans-serif", fontSize: "0.8rem", color: "#F97316", background: "none", border: "1px solid #F97316", padding: "4px 12px", borderRadius: "3px", cursor: "pointer" }}>
                        Edit
                      </button>
                      <button onClick={() => handleDelete(post.id, post.title)} disabled={deleting === post.id}
                        style={{ fontFamily: "DM Sans, sans-serif", fontSize: "0.8rem", color: "#ef4444", background: "none", border: "1px solid #ef4444", padding: "4px 12px", borderRadius: "3px", cursor: "pointer", opacity: deleting === post.id ? 0.5 : 1 }}>
                        {deleting === post.id ? "…" : "Delete"}
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}
