import React, { useEffect, useState } from "react";

const API_URL = "https://localhost:7274/api";

export default function StoreManager() {
  const [stores, setStores] = useState([]);
  const [chains, setChains] = useState([]);
  const [form, setForm] = useState({
    name: "",
    openTime: "",
    closeTime: "",
    chainId: "",
  });
  const [editId, setEditId] = useState(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    loadStores();
    loadChains();
  }, []);

  const loadStores = async () => {
    const res = await fetch(`${API_URL}/Stores`);
    const data = await res.json();
    setStores(data);
  };

  const loadChains = async () => {
    const res = await fetch(`${API_URL}/Chains`);
    const data = await res.json();
    setChains(data);
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const method = editId ? "PUT" : "POST";
    const url = editId ? `${API_URL}/Stores/${editId}` : `${API_URL}/Stores`;

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: editId,
        name: form.name,
        openTime: form.openTime,
        closeTime: form.closeTime,
        chainId: form.chainId ? parseInt(form.chainId) : null,
      }),
    });

    if (res.ok) {
      setMessage(editId ? "Pood on muudetud!" : "Pood on lisatud!");
      setForm({ name: "", openTime: "", closeTime: "", chainId: "" });
      setEditId(null);
      loadStores();
    } else {
      setMessage("Viga: ei saanud salvestada!");
    }
  };

  const handleEdit = (store) => {
    setForm({
      name: store.name,
      openTime: store.openTime,
      closeTime: store.closeTime,
      chainId: store.chainId || "",
    });
    setEditId(store.id);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Kas oled kindel, et soovid poe kustutada?")) return;
    const res = await fetch(`${API_URL}/Stores/${id}`, { method: "DELETE" });
    if (res.ok) {
      setMessage("Pood on kustutatud!");
      loadStores();
    }
  };

  return (
    <div style={{ maxWidth: 700, margin: "0 auto", padding: 20 }}>
      <h2>Poodide haldus</h2>

      <form onSubmit={handleSubmit}>
        <div>
          <label>Poe nimi:</label>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label>Avamisaeg (hh:mm):</label>
          <input
            type="time"
            name="openTime"
            value={form.openTime}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label>Sulgemisaeg (hh:mm):</label>
          <input
            type="time"
            name="closeTime"
            value={form.closeTime}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label>Vali kett:</label>
          <select
            name="chainId"
            value={form.chainId}
            onChange={handleChange}
            required
          >
            <option value="">-- vali kett --</option>
            {chains.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>

        <button type="submit" style={{ marginTop: 10 }}>
          {editId ? "Uuenda pood" : "Lisa pood"}
        </button>
      </form>

      {message && <p style={{ color: "green" }}>{message}</p>}

      <h3>Olemasolevad poed</h3>
      <table border="1" cellPadding="6" style={{ width: "100%" }}>
        <thead>
          <tr>
            <th>Nimi</th>
            <th>Avatud</th>
            <th>Suletud</th>
            <th>Kett</th>
            <th>Külastused</th>
            <th>Toimingud</th>
          </tr>
        </thead>
        <tbody>
          {stores.map((s) => (
            <tr key={s.id}>
              <td>{s.name}</td>
              <td>{s.openTime}</td>
              <td>{s.closeTime}</td>
              <td>{s.chainName}</td>
              <td>{s.visits}</td>
              <td>
                <button onClick={() => handleEdit(s)}>Muuda</button>
                <button onClick={() => handleDelete(s.id)}>Kustuta</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
