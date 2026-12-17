
import { Search, Bell, UserCircle } from "lucide-react";

function Navbar({ title }) {
  return (
    <header className="navbar">

      <div className="navbar-title">
        <h2>{title}</h2>
        <p>Welcome to CloudOps Incident Management</p>
      </div>

      <div className="navbar-actions">

        <div className="search-box">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search incidents..."
          />
        </div>

        <button className="notification-btn">
          <Bell size={20} />
        </button>

        <div className="user-profile">
          <UserCircle size={30} />
          <span>Admin</span>
        </div>

      </div>

    </header>
  );
}

export default Navbar;
