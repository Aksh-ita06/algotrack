import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  ListChecks,
  PlusCircle,
  BarChart3,
  Code2,
} from "lucide-react";

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="logo">
        <div className="logo-icon">
          <Code2 size={21} />
        </div>
      </div>

      <nav className="nav">
        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive ? "nav-link active" : "nav-link"
          }
        >
          <LayoutDashboard size={19} />
          <span>Dashboard</span>
        </NavLink>

        <NavLink
          to="/problems"
          className={({ isActive }) =>
            isActive ? "nav-link active" : "nav-link"
          }
        >
          <ListChecks size={19} />
          <span>Problems</span>
        </NavLink>

        <NavLink
          to="/add-problem"
          className={({ isActive }) =>
            isActive ? "nav-link active" : "nav-link"
          }
        >
          <PlusCircle size={19} />
          <span>Add Problem</span>
        </NavLink>

        <div className="nav-link disabled">
          <BarChart3 size={19} />
          <span>Analytics</span>
          <span className="coming-soon">Soon</span>
        </div>
      </nav>
    </aside>
  );
}

export default Sidebar;