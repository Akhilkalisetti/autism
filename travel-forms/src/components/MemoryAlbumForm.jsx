import React, { useEffect, useMemo, useRef, useState } from "react";

function MemoryAlbumForm() {
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [description, setDescription] = useState("");
  const [tags, setTags] = useState("");
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [previews, setPreviews] = useState([]); // {url, name}
  const [memories, setMemories] = useState([]);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const inputRef = useRef(null);

  const isValid = useMemo(() => {
    return title.trim() && description.trim() && (editingId ? true : previews.length > 0);
  }, [title, description, previews, editingId]);

  useEffect(() => {
    return () => {
      previews.forEach((p) => URL.revokeObjectURL(p.url));
      memories.forEach((m) => m.images.forEach((img) => URL.revokeObjectURL(img.url)));
    };
  }, []);

  const resetForm = () => {
    setTitle("");
    setDate("");
    setDescription("");
    setTags("");
    setSelectedFiles([]);
    previews.forEach((p) => URL.revokeObjectURL(p.url));
    setPreviews([]);
    if (inputRef.current) inputRef.current.value = "";
    setEditingId(null);
  };

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files || []);
    const newPreviews = files.map((file) => ({ name: file.name, url: URL.createObjectURL(file), file }));
    setSelectedFiles(files);
    setPreviews((prev) => [...prev, ...newPreviews]);
  };

  const handleRemovePreview = (idx) => {
    const item = previews[idx];
    if (item) URL.revokeObjectURL(item.url);
    setPreviews((prev) => prev.filter((_, i) => i !== idx));
    setSelectedFiles((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleAddMemory = () => {
    if (!isValid) {
      alert("Please fill title, description and add at least one image.");
      return;
    }

    const id = editingId ?? Date.now();

    const newMemory = {
      id,
      title: title.trim(),
      date: date || new Date().toISOString().slice(0, 10),
      description: description.trim(),
      tags: tags.trim(),
      images: previews.map((p) => ({ name: p.name, url: p.url })),
    };

    setMemories((prev) => {
      if (editingId) {
        return prev.map((m) => (m.id === editingId ? { ...m, ...newMemory, images: m.images.length && !previews.length ? m.images : newMemory.images } : m));
      }
      return [newMemory, ...prev];
    });

    resetForm();
  };

  const handlePreview = () => {
    if (!isValid) {
      alert("Please complete required fields first.");
      return;
    }
    setPreviewOpen(true);
  };

  const handleEdit = (mem) => {
    setEditingId(mem.id);
    setTitle(mem.title);
    setDate(mem.date);
    setDescription(mem.description);
    setTags(mem.tags || "");
    setPreviews([]);
    setSelectedFiles([]);
    if (inputRef.current) inputRef.current.value = "";
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = (id) => {
    const target = memories.find((m) => m.id === id);
    if (target) target.images.forEach((img) => URL.revokeObjectURL(img.url));
    setMemories((prev) => prev.filter((m) => m.id !== id));
  };

  const wrap = {
    background: "linear-gradient(135deg,#f0f4f8,#e6f7ff)",
    borderRadius: 20,
    padding: "24px 12px",
  };

  const card = {
    background: "#fff",
    borderRadius: 20,
    boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
    maxWidth: 900,
    margin: "0 auto",
    padding: 24,
  };

  const label = { fontWeight: 600, marginBottom: 6, display: "block" };
  const input = { width: "100%", padding: 12, borderRadius: 12, border: "1px solid #ccc" };
  const textarea = { ...input, height: 120, resize: "vertical" };

  return (
    <div style={wrap}>
      <div style={card}>
        <h2 style={{ textAlign: "center", marginBottom: 18 }}>📁 Travel Memory Album</h2>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: 12 }}>
          <div>
            <label style={label}>Title / Location</label>
            <input style={input} type="text" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g., Paris Getaway" />
          </div>
          <div>
            <label style={label}>Date</label>
            <input style={input} type="date" value={date} onChange={(e) => setDate(e.target.value)} />
          </div>
        </div>

        <div style={{ marginTop: 12 }}>
          <label style={label}>Description / Moment</label>
          <textarea style={textarea} value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Write your story or experience..." />
        </div>

        <div style={{ marginTop: 12 }}>
          <label style={label}>Upload Image(s)</label>
          <input ref={inputRef} style={{ ...input, padding: 10 }} type="file" accept="image/*" multiple onChange={handleFileChange} />
          <p style={{ color: "#666", fontSize: 13, marginTop: 6 }}>You can select multiple images.</p>
        </div>

        {previews.length > 0 && (
          <div style={{ marginTop: 12 }}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(120px,1fr))", gap: 10 }}>
              {previews.map((p, i) => (
                <div key={i} style={{ position: "relative" }}>
                  <img src={p.url} alt={p.name} style={{ width: "100%", height: 100, objectFit: "cover", borderRadius: 12, boxShadow: "0 6px 16px rgba(0,0,0,0.12)" }} />
                  <button onClick={() => handleRemovePreview(i)} style={{ position: "absolute", top: 6, right: 6, border: "none", borderRadius: 20, padding: "4px 8px", background: "#dc3545", color: "#fff", cursor: "pointer" }}>Remove</button>
                </div>
              ))}
            </div>
          </div>
        )}

        <div style={{ marginTop: 12 }}>
          <label style={label}>Category / Tags (comma-separated)</label>
          <input style={input} type="text" value={tags} onChange={(e) => setTags(e.target.value)} placeholder="Adventure, Beach, Food" />
        </div>

        <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 16 }}>
          <button
            onClick={handleAddMemory}
            disabled={!isValid}
            style={{ padding: "10px 16px", borderRadius: 12, border: "none", background: isValid ? "#28a745" : "#94d3a2", color: "#fff", cursor: isValid ? "pointer" : "not-allowed" }}
          >
            {editingId ? "Save Changes" : "Add Memory"}
          </button>
          <button onClick={handlePreview} style={{ padding: "10px 16px", borderRadius: 12, border: "none", background: "#17a2b8", color: "#fff", cursor: "pointer" }}>Preview</button>
          {editingId && (
            <button onClick={resetForm} style={{ padding: "10px 16px", borderRadius: 12, border: "1px solid #ccc", background: "#fff", color: "#333", cursor: "pointer" }}>Cancel Edit</button>
          )}
        </div>

        {previewOpen && (
          <div style={{ marginTop: 16, background: "#f8f9fa", borderRadius: 12, padding: 16 }}>
            <h4 style={{ marginTop: 0 }}>Preview</h4>
            <p><strong>Title:</strong> {title || "—"}</p>
            <p><strong>Date:</strong> {date || new Date().toISOString().slice(0, 10)}</p>
            <p><strong>Description:</strong> {description || "—"}</p>
            <p><strong>Tags:</strong> {tags || "—"}</p>
            {previews.length > 0 && (
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(120px,1fr))", gap: 10 }}>
                {previews.map((p, i) => (
                  <img key={i} src={p.url} alt={p.name} style={{ width: "100%", height: 120, objectFit: "cover", borderRadius: 12 }} />
                ))}
              </div>
            )}
            <div style={{ marginTop: 8 }}>
              <button onClick={() => setPreviewOpen(false)} style={{ padding: "8px 14px", borderRadius: 10, border: "none", background: "#6c757d", color: "#fff", cursor: "pointer" }}>Close</button>
            </div>
          </div>
        )}

        <div style={{ marginTop: 20 }}>
          <h3 style={{ marginBottom: 10 }}>Your Memories</h3>
          <div style={{ maxHeight: "50vh", overflowY: "auto", paddingRight: 6 }}>
            {memories.length === 0 ? (
              <p style={{ color: "#666" }}>No memories yet. Add your first one above.</p>
            ) : (
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: 16 }}>
                {memories.map((m) => (
                  <div key={m.id} style={{ background: "#fff", borderRadius: 16, boxShadow: "0 8px 20px rgba(0,0,0,0.12)", overflow: "hidden" }}>
                    {m.images[0] && (
                      <img src={m.images[0].url} alt={m.images[0].name} style={{ width: "100%", height: 160, objectFit: "cover" }} />)
                    }
                    <div style={{ padding: 12 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
                        <h4 style={{ margin: 0, fontSize: 16 }}>{m.title}</h4>
                        <small style={{ color: "#666" }}>{m.date}</small>
                      </div>
                      <p style={{ fontSize: 13, color: "#555", marginTop: 6, textAlign: "justify" }}>{m.description}</p>
                      {m.tags && (
                        <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 6 }}>
                          {m.tags.split(",").map((t, i) => (
                            <span key={i} style={{ background: "#e6f7ff", color: "#007bff", borderRadius: 999, padding: "4px 10px", fontSize: 12 }}>
                              {t.trim()}
                            </span>
                          ))}
                        </div>
                      )}
                      <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
                        <button onClick={() => handleEdit(m)} style={{ padding: "6px 12px", borderRadius: 8, border: "none", background: "#ffc107", color: "#222", cursor: "pointer" }}>Edit</button>
                        <button onClick={() => handleDelete(m.id)} style={{ padding: "6px 12px", borderRadius: 8, border: "none", background: "#dc3545", color: "#fff", cursor: "pointer" }}>Delete</button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default MemoryAlbumForm;
