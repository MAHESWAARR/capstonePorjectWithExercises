import { useNavigate } from "react-router-dom";
import { FaSearch, FaUserCircle } from "react-icons/fa";
import NotificationBell from "../notification/NotificationBell";
import useAuth from "../../hooks/useAuth";
import logo from "../../assets/images/logo.png";

function Navbar() {
  const navigate = useNavigate();
  const { user } = useAuth();

  return (
    <div className="navbar-container">
      {/* LOGO */}

      <div className="navbar-logo" onClick={() => navigate("/")}>
        <img src={logo} alt="Do Connet" />
      </div>

      {/* SEARCH BAR */}

      <div className="navbar-search">
        <FaSearch className="search-icon" />

        <input type="text" placeholder="Search questions..." />
      </div>

      {/* RIGHT SECTION */}

      <div className="navbar-right">
        <NotificationBell />

        <div className="profile-icon" onClick={() => navigate("/profile")}>
          <FaUserCircle size={24} />
          <span>{user?.name}</span>
        </div>
      </div>
    </div>
  );
}

export default Navbar;
