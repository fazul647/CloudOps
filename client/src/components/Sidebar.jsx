
import { LayoutDashboard, AlertCircle, Users, Cloud } from "lucide-react";

function Sidebar() {
  return (
    <aside className="sidebar">

      <div className="sidebar-logo">
        <Cloud size={28} />
        <h2>CloudOps</h2>
      </div>

      <div className="sidebar-menu">
        <p className="menu-heading">MAIN MENU</p>

        <a href="/" className="menu-item active">
          <LayoutDashboard size={20} />
          <span>Dashboard</span>
        </a>

        <a href="/incidents" className="menu-item">
          <AlertCircle size={20} />
          <span>Incidents</span>
        </a>

        <a href="#" className="menu-item">
          <Users size={20} />
          <span>Engineers</span>
        </a>

      </div>

    </aside>
  );
}

export default Sidebar;
