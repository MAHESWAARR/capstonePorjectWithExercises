import { useNavigate } from "react-router-dom";
import {  FaUserCircle } from "react-icons/fa";
import useAuth from "../../hooks/useAuth";
import logo from "../../assets/images/logo.png"
import "../../assets/styles/navbar.css"

function AdminNavbar() {

  const navigate = useNavigate();
  const { user } = useAuth();

  return (

    <div className="navbar-container">

      {/* LOGO */}

      <div
        className="navbar-logo"
        onClick={() => navigate("admin/dashboard")}
      >
        <img src={logo} alt ="Do Connet"  />
      </div>


      {/* SEARCH BAR */}

      {/* <div className="navbar-search">

        <FaSearch className="search-icon"/>

        <input
          type="text"
          placeholder="Search questions..."
        />

      </div> */}
      <h2 className="text-light text-center">ADMIN DASHBOARD</h2>


      {/* RIGHT SECTION */}

      <div className="navbar-right">

        {/* <NotificationBell /> */}

        <div
          className="profile-icon"
          onClick={() => navigate("/profile")}
        >
          <FaUserCircle size={24}/>
          <span>{user?.name}</span>
        </div>

      </div>

    </div>

  );

}

export default AdminNavbar;