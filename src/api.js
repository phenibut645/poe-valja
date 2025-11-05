const API_BASE = "https://localhost:7274/api";

export async function getOpenStores(time) {
  const res = await fetch(`${API_BASE}/Stores/open?time=${encodeURIComponent(time)}`);
  return res.json();
}

export async function visitStore(id) {
  const res = await fetch(`${API_BASE}/Stores/${id}/visit`, { method: 'POST' });
  return res.json();
}

export async function visitBatch(time) {
  const res = await fetch(`${API_BASE}/Stores/visit-batch?time=${encodeURIComponent(time)}`, { method: 'POST' });
  return res.json();
}

export async function getVisitsPerStore() {
  const res = await fetch(`${API_BASE}/Stores/visits`);
  return res.json();
}

export async function getVisitsPerChain() {
  const res = await fetch(`${API_BASE}/Chains/visits`);
  return res.json();
}
