import { useEffect, useState } from "react";
import Layout from "../components/Layout";

export default function Dashboard() {
  const [links, setLinks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [url, setUrl] = useState("");
  const [code, setCode] = useState("");
  const [error, setError] = useState("");

  async function load() {
    const r = await fetch("/api/links");
    const d = await r.json();
    setLinks(d);
    setLoading(false);
  }

  useEffect(() => {
    load();
  }, []);

  async function create(e) {
    e.preventDefault();
    setError("");

    const r = await fetch("/api/links", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url, code }),
    });

    if (!r.ok) {
      const e = await r.json();
      setError(e.error);
      return;
    }

    setUrl("");
    setCode("");
    load();
  }

  async function del(c) {
    await fetch(`/api/links/${c}`, { method: "DELETE" });
    load();
  }

  return (
    <Layout>
      <h2 className="text-lg font-semibold mb-4">Dashboard</h2>

      <form
        onSubmit={create}
        className="bg-white p-4 shadow mb-4 rounded"
      >
        <input
          className="border p-2 w-full mb-2"
          placeholder="https://example.com"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
        />
        <input
          className="border p-2 w-full mb-2"
          placeholder="custom code (optional)"
          value={code}
          onChange={(e) => setCode(e.target.value)}
        />

        <button className="bg-blue-600 text-white px-4 py-2 rounded">
          Create
        </button>

        {error && <p className="text-red-600 mt-2">{error}</p>}
      </form>

      <div className="bg-white p-4 shadow rounded">
        {loading ? (
          "Loading..."
        ) : (
          <table className="w-full text-left text-sm">
            <thead>
              <tr>
                <th>Code</th>
                <th>URL</th>
                <th>Clicks</th>
                <th>Last Clicked</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {links.map((l) => (
                <tr key={l.code} className="border-t">
                  <td>
                    <a className="text-blue-600" href={`/${l.code}`}>
                      {l.code}
                    </a>
                  </td>
                  <td className="truncate max-w-xs" title={l.url}>
                    {l.url}
                  </td>
                  <td>{l.clicks}</td>
                  <td>{l.last_clicked || "-"}</td>
                  <td>
                    <button
                      className="text-red-600"
                      onClick={() => del(l.code)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </Layout>
  );
}
