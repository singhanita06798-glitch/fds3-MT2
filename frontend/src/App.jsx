import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import ReportItem from "./pages/ReportItem";
import BrowseItems from "./pages/BrowseItems";
import ItemDetails from "./pages/ItemDetails";

function Footer() {
  return <footer>Campus Lost & Found Portal · Name: YOUR NAME · Roll No: YOUR ROLL NUMBER</footer>;
}

export default function App() {
  return <BrowserRouter><Navbar /><main className="container">
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/report" element={<ReportItem />} />
      <Route path="/browse" element={<BrowseItems />} />
      <Route path="/items/:id" element={<ItemDetails />} />
      <Route path="*" element={<div className="card">Page not found.</div>} />
    </Routes>
  </main><Footer /></BrowserRouter>;
}
