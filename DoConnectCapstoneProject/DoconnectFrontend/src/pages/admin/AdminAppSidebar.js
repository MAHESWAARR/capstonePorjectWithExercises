import { Home, MessageCircle, User , LogOut , Users,  MenuIcon} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import "../../assets/styles/sidebar.css";
import { BsQuestionSquare } from "react-icons/bs";
import { MdQuestionAnswer } from "react-icons/md";
import { CgProfile } from "react-icons/cg";


export default function AdminAppSidebar() {

  const navigate = useNavigate();
  const [collapsed, setCollapsed] = useState(false);

  const toggleSidebar = () => {
    setCollapsed(!collapsed);
  };

  return (

    <div className={`sidebar ${collapsed ? "collapsed" : ""}`}>

      {/* HEADER */}

      <div className="sidebar-header">

        <button
          className="toggle-btn"
          onClick={toggleSidebar}
        >
          <MenuIcon size={20}/>
        </button>

        {!collapsed && (
          <span className="logo-text" onClick={toggleSidebar}>
            DoConnect
          </span>
        )}

      </div>

      {/* NAVIGATION */}

      <nav className="sidebar-nav">

        <br />
        {collapsed && (
          <span className="logo-text"><Home></Home></span>
        )}
        <span/>
        {collapsed && (
          <span className="logo-text"><Users></Users></span>
        )}
        <span/>
        {collapsed && (
          <span className="logo-text"><MessageCircle></MessageCircle></span>
        )}
        <span/>
        {collapsed && (
          <span className="logo-text"><BsQuestionSquare></BsQuestionSquare></span>
        )}
        <span/>
        {collapsed && (
          <span className="logo-text"><MdQuestionAnswer></MdQuestionAnswer></span>
        )}
        <span/>
        {collapsed && (
          <span className="logo-text"><CgProfile></CgProfile></span>
        )}
        <span/>
        {collapsed && (
          <span className="logo-text"><LogOut></LogOut></span>
        )}

        <button onClick={() => navigate("/")}>
          <Home size={20}/>
          {!collapsed && <span>Home</span>}
        </button>

        <button onClick={() => navigate("/")}>
          <Users size={20}/>
          {!collapsed && <span>Users</span>}
        </button>

        <button onClick={() => navigate("/pending-qns")}>
          <MessageCircle size={20}/>
          {!collapsed && <span>Pending Question</span>}
        </button>

        <button onClick={() => navigate("/feed")}>
          <BsQuestionSquare size={20}/>
          {!collapsed && <span>Pending Answers</span>}
        </button>


        <button onClick={() => navigate("/chat")}>
          <MdQuestionAnswer size={20}/>
          {!collapsed && <span>Comment</span>}
        </button>

        <button onClick={() => navigate("/profile")}>
          <User size={20}/>
          {!collapsed && <span>Profile</span>}
        </button>

        <button onClick={() => navigate("/admin/login")}>
          <LogOut size={20}/>
          {!collapsed && <span>Logout</span>}
        </button>

      </nav>

    </div>
  );
}

