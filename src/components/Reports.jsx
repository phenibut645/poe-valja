import React, { useEffect, useState } from "react";
import { getVisitsPerStore, getVisitsPerChain } from "../api";

export default function Reports({refreshKey}) {
  const [stores, setStores] = useState([]);
  const [chains, setChains] = useState([]);

  useEffect(() => {
    async function load() {
      setStores(await getVisitsPerStore());
      setChains(await getVisitsPerChain());
    }
    load();
  }, [refreshKey]);

  return (
    <div style={{padding:20}}>
      <h2>Report: shop visits</h2>
      <ul>
        {stores.map(s => <li key={s.id}>{s.name}: {s.visits}</li>)}
      </ul>

      <h2>Report: chains visits</h2>
      <ul>
        {chains.map(c => <li key={c.id}>{c.name}: {c.visits}</li>)}
      </ul>
    </div>
  );
}
