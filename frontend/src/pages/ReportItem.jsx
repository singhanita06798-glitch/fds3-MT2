import { useNavigate } from "react-router-dom";
import ItemForm from "../components/ItemForm";
import { createItem } from "../services/item.service";

export default function ReportItem() {
  const navigate = useNavigate();
  async function submit(data) { await createItem(data); navigate("/browse"); }
  return <section className="narrow"><p className="eyebrow">MAKE A REPORT</p><h1>Report a lost or found item</h1>
    <p className="muted">Share the details so the right owner can be contacted.</p>
    <ItemForm onSubmit={submit} />
  </section>;
}
