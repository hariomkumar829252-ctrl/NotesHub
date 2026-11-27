"use client";

import { useEffect, useMemo, useState } from "react";

export default function Home() {
  const [notes, setNotes] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadNotes() {
    setLoading(true);
    setError("");
    try {
      const response = await fetch("/api/notes");
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Could not load notes");
      setNotes(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { loadNotes(); }, []);

  async function deleteNote(id) {
    if (!window.confirm("Delete this note?")) return;
    try {
      const response = await fetch(`/api/notes/${id}`, { method: "DELETE" });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Delete failed");
      setNotes((current) => current.filter((note) => note._id !== id));
    } catch (err) {
      window.alert(err.message);
    }
  }

  const filteredNotes = useMemo(() => notes.filter((note) =>
    `${note.title} ${note.subject}`.toLowerCase().includes(search.toLowerCase())
  ), [notes, search]);

  return (
    <main>
      <nav className="navbar">
        <a className="brand" href="/">📚 NotesHub</a>
        <a className="primaryButton" href="/upload">＋ Upload Notes</a>
      </nav>

      <section className="hero">
        <span className="eyebrow">LEARN • SHARE • GROW</span>
        <h1>Share Knowledge,<br /><span>Grow Together.</span></h1>
        <p>Your simple place to discover and share useful study notes.</p>
        <input
          className="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search by note title or subject..."
          aria-label="Search notes"
        />
      </section>

      <section className="content">
        <div className="sectionHeading">
          <div>
            <span className="eyebrow">STUDY LIBRARY</span>
            <h2>Available Notes</h2>
          </div>
          <span className="count">{filteredNotes.length} resources</span>
        </div>

        {loading && <p className="message">Loading notes...</p>}
        {error && <p className="error">{error}</p>}
        {!loading && !error && filteredNotes.length === 0 && (
          <div className="empty">
            <div className="emptyIcon">📖</div>
            <h3>No notes found</h3>
            <p>Try another search or upload the first study note.</p>
            <a className="primaryButton" href="/upload">Upload a Note</a>
          </div>
        )}

        <div className="grid">
          {filteredNotes.map((note) => (
            <article className="noteCard" key={note._id}>
              <div className="pdfIcon">PDF</div>
              <span className="subject">{note.subject}</span>
              <h3>{note.title}</h3>
              <p className="date">
                Added {new Date(note.createdAt).toLocaleDateString()}
              </p>
              <div className="cardActions">
                <a className="downloadButton" href={note.fileUrl} target="_blank" rel="noreferrer">
                  View / Download ↗
                </a>
                <button className="deleteButton" onClick={() => deleteNote(note._id)}>
                  Delete
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <footer>© {new Date().getFullYear()} NotesHub · BCA Minor Project</footer>
    </main>
  );
}