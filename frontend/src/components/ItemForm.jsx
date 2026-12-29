import { useState } from "react";

const initial = {
  itemName: "", description: "", reportType: "Lost", category: "Electronics",
  location: "", reportDate: new Date().toISOString().slice(0, 10),
  studentName: "", rollNumber: "", contactEmail: ""
};

export default function ItemForm({ onSubmit, submitLabel = "Submit Report" }) {
  const [form, setForm] = useState(initial);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  function change(e) { setForm({ ...form, [e.target.name]: e.target.value }); }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      await onSubmit({ ...form, reportDate: new Date(form.reportDate).toISOString() });
      setForm(initial);
    } catch (err) { setError(err.message); }
    finally { setBusy(false); }
  }

  return <form className="form-grid card" onSubmit={handleSubmit}>
    {error && <p className="error full">{error}</p>}
    <label>Item name<input name="itemName" value={form.itemName} onChange={change} required maxLength="100" placeholder="e.g. Black wallet" /></label>
    <label>Report type<select name="reportType" value={form.reportType} onChange={change}><option>Lost</option><option>Found</option></select></label>
    <label>Category<select name="category" value={form.category} onChange={change}>
      {["Electronics", "ID Card", "Books", "Bags", "Accessories", "Other"].map(x => <option key={x}>{x}</option>)}
    </select></label>
    <label>Location<input name="location" value={form.location} onChange={change} required placeholder="Where was it lost/found?" /></label>
    <label>Report date<input type="date" name="reportDate" value={form.reportDate} onChange={change} required /></label>
    <label>Student name<input name="studentName" value={form.studentName} onChange={change} required /></label>
    <label>Roll number<input name="rollNumber" value={form.rollNumber} onChange={change} required /></label>
    <label>Contact email<input type="email" name="contactEmail" value={form.contactEmail} onChange={change} required /></label>
    <label className="full">Description<textarea name="description" value={form.description} onChange={change} required rows="4" placeholder="Add identifying details..." /></label>
    <button className="button full" disabled={busy}>{busy ? "Submitting..." : submitLabel}</button>
  </form>;
}
