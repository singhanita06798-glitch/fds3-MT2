import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getDashboard } from "../services/dashboard.service";
import { getItems } from "../services/item.service";
import ItemList from "../components/ItemList";

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [recent, setRecent] = useState([]);
  const [error, setError] = useState("");
  useEffect(() => {
    Promise.all([getDashboard(), getItems()]).then(([s, r]) => {
      setStats(s); setRecent(r.items.slice(0, 3));
    }).catch(e => setError(e.message));
  }, []);
  const cards = stats ? [
    ["Total reports", stats.totalReports, "📋"], ["Lost items", stats.totalLostItems, "🔎"],
    ["Found items", stats.totalFoundItems, "🎒"], ["Open reports", stats.totalOpenReports, "🟡"],
    ["Returned items", stats.totalReturnedItems, "✅"]
  ] : [];
  return <section>
    <div className="hero"><div><p className="eyebrow">CAMPUS COMMUNITY</p><h1>Lost something?<br/>Found something?</h1>
      <p>Help campus belongings find their way home.</p><Link className="button light" to="/report">+ Report an item</Link></div>
      <div className="hero-icon">🎒</div></div>
    {error && <p className="error">{error} — check that the backend and MongoDB are running.</p>}
    <h2 className="section-title">Dashboard overview</h2>
    <div className="stats">{cards.map(([label, value, icon]) => <div className="card stat" key={label}><span>{icon}</span><strong>{value}</strong><small>{label}</small></div>)}</div>
    <div className="section-heading"><h2>Recent reports</h2><Link to="/browse">View all →</Link></div>
    <ItemList items={recent} onDelete={() => {}} />
  </section>;
}
