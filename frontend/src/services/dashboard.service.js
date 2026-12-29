const API = import.meta.env.VITE_API_URL || "http://localhost:5000/api";
export async function getDashboard() {
  const response = await fetch(`${API}/dashboard`);
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || "Could not load dashboard");
  return data;
}
