import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import "../../assets/styles/layout.css";

function AppLayout({ children }) {
  return (
    <div className="app-layout">
      <Navbar />

      <div className="layout-body">
        <Sidebar />

        <div className="layout-content">{children}</div>
      </div>
    </div>
  );
}

export default AppLayout;
