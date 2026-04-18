import { useState, useEffect } from "react";
import { useParams, useLocation, Link } from "wouter";
import Nav from "../components/Nav";
import { createPost, updatePost, getAllPosts, formatDate, type Post } from "../lib/api";
import { isLoggedIn } from "../lib/auth";
import { marked } from "marked";

interface EditorProps {
  mode: "new" | "edit";
}

export default function BlogEditor({ mode }: EditorProps) {
  const { id } = useParams<{ id: string }>();
  const [, navigate] = useLocation();
  const [authorized, setAuthorized] = useState(false);
  const [loading, setLoading] = useState(mode === "edit");
  const [saving, setSaving] = useState(false);
  const [activeTab, setActiveTab] = useState<"write" | "preview">("write");

  const [title, setTitle] = useState("");
  const [excerpt, setExcerpt] = useState("");
  const [body, setBody] = useState("");
  const [tags, setTags] = useState("");
  const [published, setPublished] = useState(true);
  const [postId, setPostId] = useState<number | null>(null);

  useEffect(() => {
    if (!isLoggedIn()) {
      navigate("/blog");
      return;
    }
    setAuthorized(true);

    if (mode === "edit" && id) {
      getAllPosts().then(posts => {
        const post = posts.find(p => p.id === parseInt(id));
        if (!post) { navigate("/blog"); return; }
        setTitle(post.title);
        setExcerpt(post.excerpt);
        setBody(post.body);
        setTags(post.tags);
        setPublished(post.published);
        setPostId(post.id);
        setLoading(false);
      });
    }
  }, [mode, id]);

  const handleSave = async () => {
    if (!title.trim()) return alert("Title is required.");
    setSaving(true);
    const data = { title: title.trim(), excerpt: excerpt.trim(), body: body.trim(), tags: tags.trim(), published };
    let result: Post | null = null;
    if (mode === "new") {
      result = await createPost(data);
    } else if (postId) {
      result = await updatePost(postId, data);
    }
    setSaving(false);
    if (result) navigate("/blog");
    else alert("Failed to save. Make sure you're logged in.");
  };

  const previewHtml = marked(body || "", { breaks: true }) as string;

  if (!authorized || loading) {
    return (
      <div style={{ minHeight: "100vh", background: "#F5F4F0" }}>
        <Nav />
        <div style={{ display: "flex", justifyContent: "center", padding: "8rem 0" }}>
          <p style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "0.875rem", color: "#6B6B6B" }}>Loading…</p>
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: "100vh", background: "#F5F4F0" }}>
      <Nav />

      {/* Editor header */}
      <section style={{ background: "#0D0D0F", padding: "2.5rem 0" }}>
        <div className="max-w-6xl mx-auto px-6 flex justify-between align-center flex-wrap gap-4">
          <div>
            <Link href="/blog"><span style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "0.75rem", color: "#6B6B6B", cursor: "pointer" }}>← Blog</span></Link>
            <h1 style={{ fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: "1.75rem", color: "#F5F4F0", letterSpacing: "-0.02em", marginTop: "0.5rem" }}>
              {mode === "new" ? "New Post" : "Edit Post"}
            </h1>
          </div>
          <div style={{ display: "flex", gap: "0.75rem", alignItems: "center" }}>
            <label style={{ display: "flex", alignItems: "center", gap: "0.5rem", cursor: "pointer" }}>
              <input type="checkbox" checked={published} onChange={e => setPublished(e.target.checked)}
                style={{ accentColor: "#F97316", width: "16px", height: "16px" }} />
              <span style={{ fontFamily: "DM Sans, sans-serif", fontSize: "0.875rem", color: "#A0A0A8" }}>Published</span>
            </label>
            <Link href="/blog">
              <span style={{ fontFamily: "DM Sans, sans-serif", fontSize: "0.875rem", color: "#A0A0A8", cursor: "pointer", padding: "0.625rem 1.25rem", border: "1px solid #2A2A2E", borderRadius: "4px" }}>Cancel</span>
            </Link>
            <button onClick={handleSave} disabled={saving}
              style={{ background: "#F97316", color: "#fff", fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: "0.875rem", padding: "0.625rem 1.5rem", border: "none", borderRadius: "4px", cursor: saving ? "not-allowed" : "pointer", opacity: saving ? 0.7 : 1 }}>
              {saving ? "Saving…" : mode === "new" ? "Publish" : "Save"}
            </button>
          </div>
        </div>
      </section>

      {/* Editor body */}
      <div className="max-w-6xl mx-auto px-6" style={{ padding: "2.5rem 1.5rem 5rem" }}>
        {/* Title */}
        <input
          type="text"
          placeholder="Post title…"
          value={title}
          onChange={e => setTitle(e.target.value)}
          style={{ width: "100%", fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: "2rem", color: "#0D0D0F", background: "transparent", border: "none", outline: "none", borderBottom: "2px solid #E2E1DC", paddingBottom: "0.75rem", marginBottom: "1.25rem", letterSpacing: "-0.02em" }}
        />

        {/* Excerpt */}
        <input
          type="text"
          placeholder="Short description / excerpt…"
          value={excerpt}
          onChange={e => setExcerpt(e.target.value)}
          style={{ width: "100%", fontFamily: "DM Sans, sans-serif", fontSize: "1rem", color: "#0D0D0F", background: "transparent", border: "none", outline: "none", borderBottom: "1px solid #E2E1DC", paddingBottom: "0.75rem", marginBottom: "1.25rem" }}
        />

        {/* Tags */}
        <input
          type="text"
          placeholder="Tags (comma-separated): embedded, python, homework…"
          value={tags}
          onChange={e => setTags(e.target.value)}
          style={{ width: "100%", fontFamily: "JetBrains Mono, monospace", fontSize: "0.8rem", color: "#6B6B6B", background: "transparent", border: "none", outline: "none", borderBottom: "1px solid #E2E1DC", paddingBottom: "0.75rem", marginBottom: "2rem" }}
        />

        {/* Tab switcher */}
        <div style={{ display: "flex", gap: "0", marginBottom: "1.25rem", borderBottom: "1px solid #E2E1DC" }}>
          {(["write", "preview"] as const).map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)}
              style={{ fontFamily: "DM Sans, sans-serif", fontWeight: 500, fontSize: "0.875rem", padding: "0.5rem 1.25rem", background: "none", border: "none", cursor: "pointer", color: activeTab === tab ? "#0D0D0F" : "#A0A0A8", borderBottom: activeTab === tab ? "2px solid #F97316" : "2px solid transparent", marginBottom: "-1px", textTransform: "capitalize", letterSpacing: "0.01em" }}>
              {tab}
            </button>
          ))}
        </div>

        {/* Write */}
        {activeTab === "write" && (
          <div>
            <div style={{ background: "#1A1A1E", borderRadius: "4px", padding: "0.625rem 1rem", marginBottom: "0.5rem", display: "flex", gap: "1rem", flexWrap: "wrap" }}>
              {[["**Bold**", "**bold**"], ["*Italic*", "*italic*"], ["# H1", "# "], ["## H2", "## "], ["```code```", "```\n\n```"], ["> Quote", "> "], ["- List", "- item"]].map(([label, syntax]) => (
                <button key={label} onClick={() => setBody(prev => prev + syntax)}
                  style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "0.7rem", color: "#A0A0A8", background: "none", border: "none", cursor: "pointer", padding: "2px 6px" }}
                  title={`Insert ${label}`}>{label}</button>
              ))}
            </div>
            <textarea
              value={body}
              onChange={e => setBody(e.target.value)}
              placeholder="Write in Markdown… &#10;&#10;## My Project&#10;&#10;Describe what you built, what you learned, code snippets, equations — whatever."
              style={{ width: "100%", minHeight: "520px", fontFamily: "JetBrains Mono, monospace", fontSize: "0.9rem", color: "#0D0D0F", background: "#fff", border: "1px solid #E2E1DC", borderRadius: "4px", padding: "1.25rem", outline: "none", resize: "vertical", lineHeight: 1.7 }}
            />
          </div>
        )}

        {/* Preview */}
        {activeTab === "preview" && (
          <div style={{ background: "#fff", border: "1px solid #E2E1DC", borderRadius: "4px", padding: "2rem 2.5rem", minHeight: "520px" }}>
            {body.trim() ? (
              <div className="prose" dangerouslySetInnerHTML={{ __html: previewHtml }} />
            ) : (
              <p style={{ fontFamily: "DM Sans, sans-serif", color: "#A0A0A8", fontStyle: "italic" }}>Nothing to preview yet.</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
