import { Link } from "react-router-dom";
import StatusBadge from "./StatusBadge";

export default function ItemList({ items, onDelete }) {
  if (!items.length) return <div className="empty card">No item reports found. Try changing your filters.</div>;
  return <div className="item-grid">{items.map(item => <article className="card item-card" key={item._id}>
    <div className="card-top"><span className={`type ${item.reportType.toLowerCase()}`}>{item.reportType}</span><StatusBadge status={item.status} /></div>
    <h3>{item.itemName}</h3>
    <p className="muted">{item.category} · {item.location}</p>
    <p className="clamp">{item.description}</p>
    <div className="card-actions">
      <Link className="button small" to={`/items/${item._id}`}>View details</Link>
      <button className="button danger small" onClick={() => onDelete(item._id)}>Delete</button>
    </div>
  </article>)}</div>;
}
