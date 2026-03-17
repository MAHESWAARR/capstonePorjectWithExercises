import "../../assets/styles/layout.css";
import AdminNavbar from "./AdminNavbar";

import AdminAppSidebar from "./AdminAppSidebar";

function AdminAppLayout({ children }) {
  return (
    <div className="app-layout">
      <AdminNavbar />

      <div className="layout-body">
        <AdminAppSidebar />

        <div className="adminapp-layout-content">{children}</div>
      </div>
    </div>
  );
}

export default AdminAppLayout;
