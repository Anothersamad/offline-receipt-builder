import { useEffect, useState } from "react";
import "./App.css";
import type { BusinessDoc, SavedDoc } from "./types";
import { makeDefaultDoc, uid } from "./defaults";
import { Editor } from "./components/Editor";
import { Preview } from "./components/Preview";
import {
  loadCurrentDoc,
  loadSavedDocs,
  persistCurrentDoc,
  persistSavedDocs,
} from "./storage";

export default function App() {
  const [doc, setDoc] = useState<BusinessDoc>(() => loadCurrentDoc() ?? makeDefaultDoc());
  const [saved, setSaved] = useState<SavedDoc[]>(() => loadSavedDocs());
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    persistCurrentDoc(doc);
  }, [doc]);

  const updateSaved = (next: SavedDoc[]) => {
    setSaved(next);
    persistSavedDocs(next);
  };

  const handleSave = () => {
    const name = `${doc.type === "invoice" ? "Invoice" : "Receipt"} ${doc.number || ""}`.trim();
    if (activeId) {
      updateSaved(
        saved.map((s) =>
          s.id === activeId ? { ...s, name, updatedAt: Date.now(), doc } : s,
        ),
      );
    } else {
      const id = uid();
      updateSaved([{ id, name, updatedAt: Date.now(), doc }, ...saved]);
      setActiveId(id);
    }
  };

  const handleLoad = (id: string) => {
    const found = saved.find((s) => s.id === id);
    if (found) {
      setDoc(found.doc);
      setActiveId(id);
    }
  };

  const handleDelete = (id: string) => {
    updateSaved(saved.filter((s) => s.id !== id));
    if (activeId === id) setActiveId("");
  };

  const handleNew = () => {
    setDoc(makeDefaultDoc(doc.type));
    setActiveId("");
  };

  const handlePrint = () => window.print();

  return (
    <div className="app">
      <header className="toolbar no-print">
        <div className="toolbar-brand">
          <span className="logo-dot" />
          <span>Receipt &amp; Invoice Builder</span>
        </div>
        <div className="toolbar-actions">
          <select
            className="saved-select"
            value={activeId}
            onChange={(e) => {
              if (e.target.value) handleLoad(e.target.value);
            }}
          >
            <option value="">{saved.length ? "Open saved…" : "No saved documents"}</option>
            {saved.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name || "Untitled"}
              </option>
            ))}
          </select>
          {activeId && (
            <button
              type="button"
              className="btn ghost"
              onClick={() => handleDelete(activeId)}
            >
              Delete
            </button>
          )}
          <button type="button" className="btn ghost" onClick={handleNew}>
            New
          </button>
          <button type="button" className="btn" onClick={handleSave}>
            {activeId ? "Update" : "Save"}
          </button>
          <button type="button" className="btn primary" onClick={handlePrint}>
            Download / Print PDF
          </button>
        </div>
      </header>

      <main className="layout">
        <section className="pane editor-pane no-print">
          <Editor doc={doc} onChange={setDoc} />
        </section>
        <section className="pane preview-pane">
          <Preview doc={doc} />
        </section>
      </main>
    </div>
  );
}
