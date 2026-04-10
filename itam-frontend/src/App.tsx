import { useCallback, useEffect, useState } from "react";
import type { Asset, AssetStatus } from "./api";
import { createAsset, deleteAsset, listAssets } from "./api";

const statusOptions: AssetStatus[] = ["ACTIVE", "RETIRED", "MAINTENANCE"];

export function App() {
  const [assets, setAssets] = useState<Asset[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [assetType, setAssetType] = useState("Laptop");
  const [serial, setSerial] = useState("");
  const [status, setStatus] = useState<AssetStatus>("ACTIVE");
  const [assigned, setAssigned] = useState("");

  const refresh = useCallback(async () => {
    setError(null);
    setLoading(true);
    try {
      setAssets(await listAssets());
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load assets");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  async function onCreate(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    try {
      await createAsset({
        name,
        assetType,
        serialNumber: serial || null,
        status,
        assignedTo: assigned || null,
      });
      setName("");
      setSerial("");
      setAssigned("");
      await refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Create failed");
    }
  }

  async function onDelete(id: string | undefined) {
    if (!id) return;
    setError(null);
    try {
      await deleteAsset(id);
      await refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Delete failed");
    }
  }

  return (
    <div style={{ maxWidth: 960, margin: "0 auto", padding: "1.5rem" }}>
      <header style={{ marginBottom: "1.5rem" }}>
        <h1 style={{ margin: 0, fontSize: "1.75rem" }}>IT Asset Management</h1>
        <p style={{ margin: "0.35rem 0 0", color: "#475569" }}>
          Minimal catalog: create and list assets backed by the Java API.
        </p>
      </header>

      {error && (
        <div
          role="alert"
          style={{
            background: "#fef2f2",
            color: "#991b1b",
            padding: "0.75rem 1rem",
            borderRadius: 8,
            marginBottom: "1rem",
          }}
        >
          {error}
        </div>
      )}

      <section
        style={{
          background: "#fff",
          borderRadius: 12,
          padding: "1.25rem",
          boxShadow: "0 1px 3px rgb(15 23 42 / 8%)",
          marginBottom: "1.5rem",
        }}
      >
        <h2 style={{ margin: "0 0 1rem", fontSize: "1.1rem" }}>New asset</h2>
        <form
          onSubmit={(e) => void onCreate(e)}
          style={{ display: "grid", gap: "0.75rem", gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))" }}
        >
          <label style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            <span style={{ fontSize: "0.85rem", color: "#64748b" }}>Name</span>
            <input value={name} onChange={(e) => setName(e.target.value)} required />
          </label>
          <label style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            <span style={{ fontSize: "0.85rem", color: "#64748b" }}>Type</span>
            <input value={assetType} onChange={(e) => setAssetType(e.target.value)} required />
          </label>
          <label style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            <span style={{ fontSize: "0.85rem", color: "#64748b" }}>Serial</span>
            <input value={serial} onChange={(e) => setSerial(e.target.value)} />
          </label>
          <label style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            <span style={{ fontSize: "0.85rem", color: "#64748b" }}>Status</span>
            <select value={status} onChange={(e) => setStatus(e.target.value as AssetStatus)}>
              {statusOptions.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </label>
          <label style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            <span style={{ fontSize: "0.85rem", color: "#64748b" }}>Assigned to</span>
            <input value={assigned} onChange={(e) => setAssigned(e.target.value)} />
          </label>
          <div style={{ display: "flex", alignItems: "flex-end" }}>
            <button
              type="submit"
              style={{
                padding: "0.5rem 1rem",
                background: "#0f766e",
                color: "#fff",
                border: "none",
                borderRadius: 8,
                cursor: "pointer",
              }}
            >
              Add asset
            </button>
          </div>
        </form>
      </section>

      <section
        style={{
          background: "#fff",
          borderRadius: 12,
          padding: "1.25rem",
          boxShadow: "0 1px 3px rgb(15 23 42 / 8%)",
        }}
      >
        <h2 style={{ margin: "0 0 1rem", fontSize: "1.1rem" }}>Assets</h2>
        {loading ? (
          <p style={{ color: "#64748b" }}>Loading…</p>
        ) : assets.length === 0 ? (
          <p style={{ color: "#64748b" }}>No assets yet.</p>
        ) : (
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.95rem" }}>
              <thead>
                <tr style={{ textAlign: "left", borderBottom: "1px solid #e2e8f0" }}>
                  <th style={{ padding: "0.5rem 0" }}>Name</th>
                  <th>Type</th>
                  <th>Serial</th>
                  <th>Status</th>
                  <th>Assigned</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {assets.map((a) => (
                  <tr key={a.id} style={{ borderBottom: "1px solid #f1f5f9" }}>
                    <td style={{ padding: "0.5rem 0" }}>{a.name}</td>
                    <td>{a.assetType}</td>
                    <td>{a.serialNumber ?? "—"}</td>
                    <td>{a.status}</td>
                    <td>{a.assignedTo ?? "—"}</td>
                    <td>
                      <button
                        type="button"
                        onClick={() => void onDelete(a.id)}
                        style={{
                          padding: "0.25rem 0.6rem",
                          background: "transparent",
                          border: "1px solid #cbd5e1",
                          borderRadius: 6,
                          cursor: "pointer",
                        }}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
