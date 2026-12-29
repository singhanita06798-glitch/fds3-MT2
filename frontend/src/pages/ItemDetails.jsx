import { useEffect, useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import StatusBadge from "../components/StatusBadge";
import { getItem, updateItem } from "../services/item.service";

export default function ItemDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [item, setItem] = useState(null);
  const [error, setError] = useState("");
  useEffect(() => { getItem(id).then(setItem).catch(e => setError(e.message)); }, [id]);
  async function changeStatus(status) {
    try { const result = await updateItem(id, { status }); setItem(result.item); }
    catch (e) { setError(e.message); }
  }
  if (error) return <p className="error">{error} <Link to="/browse">Back to browse</Link></p>;
  if (!item) return <p>Loading item details...</p>;
  return <section className="narrow">
    <Link to="/browse" className="back">← Back to items</Link>
    <div className="card details">
      <div className="card-top"><span className={`type ${item.reportType.toLowerCase()}`}>{item.reportType}</span><StatusBadge status={item.status} /></div>
      <h1>{item.itemName}</h1><p>{item.description}</p>
      <dl>
        <dt>Category</dt><dd>{item.category}</dd><dt>Location</dt><dd>{item.location}</dd>
        <dt>Report date</dt><dd>{new Date(item.reportDate).toLocaleDateString()}</dd>
        <dt>Student name</dt><dd>{item.studentName}</dd><dt>Roll number</dt><dd>{item.rollNumber}</dd>
        <dt>Contact email</dt><dd><a href={`mailto:${item.contactEmail}`}>{item.contactEmail}</a></dd>
      </dl>
      <label>Update status<select value={item.status} onChange={e => changeStatus(e.target.value)}>
        <option>Open</option><option>Claimed</option><option>Returned</option>
      </select></label>
      <p className="muted">Changing this dropdown saves the status to MongoDB.</p>
      <button className="button secondary" onClick={() => navigate("/browse")}>Done</button>
    </div>
  </section>;
}
