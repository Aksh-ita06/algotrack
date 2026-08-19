import { Search, Bell } from "lucide-react";

function Navbar({ title, subtitle }) {
  return (
    <header className="navbar">
      <div>
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
      </div>

      <div className="navbar-actions">
        <div className="search-box">
          <Search size={18} />
          <input placeholder="Search problems..." />
        </div>

        <button className="icon-button">
          <Bell size={19} />
        </button>
      </div>
    </header>
  );
}

export default Navbar;