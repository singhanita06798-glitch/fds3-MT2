import { useEffect, useState } from "react";
import ItemList from "../components/ItemList";
import { deleteItem, getItems } from "../services/item.service";

export default function BrowseItems() {
  const [items, setItems] = useState([]);
  const [filters, setFilters] = useState({ search: "", reportType: "", category: "" });
  const [error, setError] = useState("");
  async function load() {
    try { const data = await getItems(filters); setItems(data.items); setError(""); }
    catch (e) { setError(e.message); }
  }
  useEffect(() => { load(); }, [filters.search, filters.reportType, filters.category]);
  async function remove(id) {
    if (!window.confirm("Delete this item report?")) return;
    try { await deleteItem(id); load(); } catch (e) { setError(e.message); }
  }
  return <section><p className="eyebrow">CAMPUS REPORTS</p><h1>Browse items</h1>
    <div className="filters card">
      <input placeholder="Search by item name..." value={filters.search} onChange={e => setFilters({...filters, search:e.target.value})} />
      <select value={filters.reportType} onChange={e => setFilters({...filters, reportType:e.target.value})}><option value="">All types</option><option>Lost</option><option>Found</option></select>
      <select value={filters.category} onChange={e => setFilters({...filters, category:e.target.value})}><option value="">All categories</option>{["Electronics","ID Card","Books","Bags","Accessories","Other"].map(x=><option key={x}>{x}</option>)}</select>
    </div>
    {error && <p className="error">{error}</p>}
    <p className="muted">{items.length} report(s) found</p>
    <ItemList items={items} onDelete={remove} />
  </section>;
}
