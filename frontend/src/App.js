import { useEffect, useState } from "react";
import { API_BASE_URL } from "./config";

function App() {
  const [items, setItems] = useState([]);
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadItems() {
    setError("");
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE_URL}/api/items`);
      if (!res.ok) throw new Error(`GET /api/items failed: ${res.status}`);
      const data = await res.json();
      setItems(data);
    } catch (e) {
      setError(e.message || "Failed to load items");
    } finally {
      setLoading(false);
    }
  }

  async function createItem(e) {
    e.preventDefault();
    setError("");

    const trimmed = name.trim();
    if (!trimmed) {
      setError("Name is required");
      return;
    }

    try {
      const res = await fetch(`${API_BASE_URL}/api/items`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: trimmed }),
      });

      if (!res.ok) {
        const maybeJson = await res.json().catch(() => null);
        throw new Error(maybeJson?.error || `POST /api/items failed: ${res.status}`);
      }

      setName("");
      await loadItems();
    } catch (e) {
      setError(e.message || "Failed to create item");
    }
  }

  useEffect(() => {
    loadItems();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div style={{ maxWidth: 600, margin: "40px auto", fontFamily: "system-ui" }}>
      <h1>MyApp</h1>
      <p>Minimal React + Node + Postgres</p>

      <form onSubmit={createItem} style={{ display: "flex", gap: 8 }}>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Item name"
          style={{ flex: 1, padding: 10 }}
        />
        <button type="submit" style={{ padding: "10px 14px" }}>
          Add
        </button>
      </form>

      {error && (
        <div style={{ marginTop: 12, color: "crimson" }}>
          <strong>Error:</strong> {error}
        </div>
      )}

      <div style={{ marginTop: 20 }}>
        {loading ? (
          <p>Loading…</p>
        ) : (
          <>
            <h3>Items</h3>
            {items.length === 0 ? (
              <p>(no items yet)</p>
            ) : (
              <ul>
                {items.map((it) => (
                  <li key={it.id}>
                    {it.name}{" "}
                    <small style={{ color: "#666" }}>
                      ({new Date(it.created_at).toLocaleString()})
                    </small>
                  </li>
                ))}
              </ul>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default App;
