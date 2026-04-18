import { useState, useEffect } from "react";
import { useParams, useLocation, Link } from "wouter";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import { getPost, formatDate, type Post } from "../lib/api";
import { marked } from "marked";
import { isLoggedIn } from "../lib/auth";

export default function BlogPost() {
  const { slug } = useParams<{ slug: string }>();
  const [, navigate] = useLocation();
  const [post, setPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [loggedIn, setLoggedIn] = useState(false);

  useEffect(() => {
    setLoggedIn(isLoggedIn());
    if (!slug) return;
    getPost(slug).then(data => {
      if (!data) setNotFound(true);
      else setPost(data);
      setLoading(false);
    });
  }, [slug]);

  if (loading) {
    return (
      <div style={{ minHeight: "100vh", background: "#F5F4F0" }}>
        <Nav />
        <div style={{ display: "flex", justifyContent: "center", padding: "8rem 0" }}>
          <p style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "0.875rem", color: "#6B6B6B" }}>Loading…</p>
        </div>
      </div>
    );
  }

  if (notFound || !post) {
    return (
      <div style={{ minHeight: "100vh", background: "#F5F4F0" }}>
        <Nav />
        <div style={{ maxWidth: "720px", margin: "0 auto", padding: "8rem 2rem", textAlign: "center" }}>
          <p style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: "1.5rem", color: "#0D0D0F", marginBottom: "0.75rem" }}>Post not found</p>
          <Link href="/blog"><span style={{ color: "#F97316", fontFamily: "DM Sans, sans-serif", cursor: "pointer" }}>← Back to blog</span></Link>
        </div>
        <Footer />
      </div>
    );
  }

  const html = marked(post.body || "", { breaks: true }) as string;

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", background: "#F5F4F0" }}>
      <Nav />

      {/* Post header */}
      <section style={{ background: "#0D0D0F", padding: "4rem 0 3rem" }}>
        <div style={{ maxWidth: "760px", margin: "0 auto", padding: "0 2rem" }}>
          <Link href="/blog">
            <span style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "0.75rem", color: "#6B6B6B", cursor: "pointer", letterSpacing: "0.05em" }}>← Blog</span>
          </Link>
          <div style={{ marginTop: "1.5rem" }}>
            {post.tags && (
              <div style={{ display: "flex", gap: "0.375rem", marginBottom: "1rem", flexWrap: "wrap" }}>
                {post.tags.split(",").filter(Boolean).map(tag => (
                  <span key={tag.trim()} style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "0.65rem", color: "#F97316", background: "rgba(249,115,22,0.12)", border: "1px solid rgba(249,115,22,0.25)", padding: "2px 8px", borderRadius: "2px" }}>{tag.trim()}</span>
                ))}
              </div>
            )}
            <h1 style={{ fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: "clamp(1.75rem, 4vw, 2.75rem)", color: "#F5F4F0", letterSpacing: "-0.02em", lineHeight: 1.12, marginBottom: "1rem" }}>
              {post.title}
            </h1>
            <div style={{ display: "flex", gap: "1.5rem", alignItems: "center", flexWrap: "wrap" }}>
              <p style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "0.75rem", color: "#6B6B6B" }}>
                {formatDate(post.createdAt)}
              </p>
              {!post.published && (
                <span style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "0.65rem", background: "#2A2A2E", color: "#A0A0A8", padding: "2px 8px", borderRadius: "2px" }}>DRAFT</span>
              )}
              {loggedIn && (
                <button onClick={() => navigate(`/blog/edit/${post.id}`)}
                  style={{ fontFamily: "DM Sans, sans-serif", fontSize: "0.8rem", color: "#F97316", background: "none", border: "1px solid rgba(249,115,22,0.3)", padding: "3px 10px", borderRadius: "3px", cursor: "pointer" }}>
                  Edit
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Body */}
      <section style={{ flex: 1, padding: "3.5rem 0 5rem" }}>
        <div style={{ maxWidth: "760px", margin: "0 auto", padding: "0 2rem" }}>
          {post.excerpt && (
            <p style={{ fontFamily: "DM Sans, sans-serif", fontSize: "1.125rem", color: "#6B6B6B", lineHeight: 1.65, marginBottom: "2.5rem", paddingBottom: "2.5rem", borderBottom: "1px solid #E2E1DC", fontStyle: "italic" }}>
              {post.excerpt}
            </p>
          )}
          <div className="prose" dangerouslySetInnerHTML={{ __html: html }} />
        </div>
      </section>

      {/* Back link */}
      <div style={{ maxWidth: "760px", margin: "0 auto", padding: "0 2rem 4rem" }}>
        <Link href="/blog">
          <span style={{ fontFamily: "Syne, sans-serif", fontWeight: 600, fontSize: "0.875rem", color: "#F97316", cursor: "pointer", textDecoration: "none" }}>← Back to Blog</span>
        </Link>
      </div>

      <Footer />
    </div>
  );
}
