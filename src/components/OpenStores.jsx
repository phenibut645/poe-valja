import React, { useState } from "react";
import { getOpenStores, visitStore, visitBatch } from "../api";

export default function OpenStores({ onDataChanged }) {
  const [time, setTime] = useState("12:00");
  const [stores, setStores] = useState([]);
  const [message, setMessage] = useState("");

  async function fetchOpen() {
    try {
      const data = await getOpenStores(time);
      setStores(data);
      setMessage(`${data.length} shops open at ${time}`);
    } catch (e) {
      setMessage("Error fetching");
    }
  }

  async function onVisit(id) {
    await visitStore(id);
    setStores(prev => prev.map(s => s.id === id ? { ...s, visits: s.visits + 1 } : s));
    onDataChanged();
  }

  async function onBatchVisit() {
    const res = await visitBatch(time);
    setMessage(`${res.visitedCount} stores visited (batch)`);
    setStores(prev => prev.map(s => ({ ...s, visits: s.visits + 1 })));
    onDataChanged();
  }

  return (
    <div style={{padding:20}}>
      <h2>Kaupluse avamise kontrollimine</h2>
      <div>
        <label>Aeg (HH:mm): </label>
        <input value={time} onChange={e => setTime(e.target.value)} />
        <button onClick={fetchOpen} style={{marginLeft:10}}>Leia avatud</button>
        <button onClick={onBatchVisit} style={{marginLeft:10}}>Külasta kõik avatud</button>
      </div>

      <p>{message}</p>

      <ul>
        {stores.map(s => (
          <li key={s.id} style={{margin: "8px 0"}}>
            <strong>{s.name}</strong> ({s.chainName}) — {s.openTime}–{s.closeTime}
            <br />
            Visits: {s.visits}
            <button onClick={() => onVisit(s.id)} style={{marginLeft:10}}>Külasta</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
