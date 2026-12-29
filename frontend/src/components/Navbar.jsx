import { NavLink } from "react-router-dom";

export default function Navbar() {
  return <header className="navbar">
    <NavLink to="/" className="brand">🎒 Campus<span>Find</span></NavLink>
    <nav>
      <NavLink to="/">Dashboard</NavLink>
      <NavLink to="/browse">Browse Items</NavLink>
      <NavLink to="/report">Report Item</NavLink>
    </nav>
  </header>;
}
