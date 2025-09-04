const API_BASE = "http://localhost:3000";
export async function shortenUrl(data) {
  const res = await fetch(`${API_BASE}/shorten`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
}
export async function getStats() {
  const res = await fetch(`${API_BASE}/stats`);
  return res.json();
}
