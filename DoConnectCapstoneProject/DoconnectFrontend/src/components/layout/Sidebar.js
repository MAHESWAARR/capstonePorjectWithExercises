/* import { Home, MessageCircle, User, PlusSquare } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Sidebar() {
  const navigate = useNavigate();

  return (
    <div className="h-screen w-64 border-r bg-white flex flex-col">

      <div className="p-4 font-bold text-lg">
        DoConnect
      </div>

      <nav className="flex flex-col gap-4 p-4">

        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-2 p-2 hover:bg-gray-100 rounded"
        >
          <Home size={18}/>
          Home
        </button>

        <button
          onClick={() => navigate("/feed")}
          className="flex items-center gap-2 p-2 hover:bg-gray-100 rounded"
        >
          <MessageCircle size={18}/>
          Question Feed
        </button>

        <button
          onClick={() => navigate("/ask")}
          className="flex items-center gap-2 p-2 hover:bg-gray-100 rounded"
        >
          <PlusSquare size={18}/>
          Ask Question
        </button>

        <button
          onClick={() => navigate("/chat")}
          className="flex items-center gap-2 p-2 hover:bg-gray-100 rounded"
        >
          <MessageCircle size={18}/>
          Chat
        </button>

        <button
          onClick={() => navigate("/profile")}
          className="flex items-center gap-2 p-2 hover:bg-gray-100 rounded"
        >
          <User size={18}/>
          Profile
        </button>

      </nav>

    </div>
  );
} */


import { Home, MessageCircle, User, PlusSquare, Menu , LogOut, MessageCircleHeart } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import "../../assets/styles/sidebar.css";

export default function Sidebar() {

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
          <Menu size={20}/>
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
          <span className="logo-text"><MessageCircle></MessageCircle></span>
        )}
        <span/>
        {collapsed && (
          <span className="logo-text"><PlusSquare></PlusSquare></span>
        )}
        <span/>
        {collapsed && (
          <span className="logo-text"><MessageCircle></MessageCircle></span>
        )}
        <span/>
        {collapsed && (
          <span className="logo-text"><User></User></span>
        )}
        <span/>
        {collapsed && (
          <span className="logo-text"><LogOut></LogOut></span>
        )}

        <button onClick={() => navigate("/")}>
          <Home size={20}/>
          {!collapsed && <span>Home</span>}
        </button>

        <button onClick={() => navigate("/feed")}>
          <MessageCircle size={20}/>
          {!collapsed && <span>Question Feed</span>}
        </button>

        <button onClick={() => navigate("/ask")}>
          <PlusSquare size={20}/>
          {!collapsed && <span>Ask Question</span>}
        </button>

        <button onClick={() => navigate("/connect")}>
          <MessageCircleHeart size={20}/>
          {!collapsed && <span>Connect</span>}
        </button>

        <button onClick={() => navigate("/profile")}>
          <User size={20}/>
          {!collapsed && <span>Profile</span>}
        </button>

        <button onClick={() => navigate("/login")}>
          <LogOut size={20}/>
          {!collapsed && <span>Logout</span>}
        </button>

      </nav>

    </div>
  );
}