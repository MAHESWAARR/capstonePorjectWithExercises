import { useEffect, useState } from "react";
import { FaBell } from "react-icons/fa";
import API from "../../api/axios";
import "../../assets/styles/navbar.css";

function NotificationBell() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    fetchNotifications();
  }, []);

  const fetchNotifications = async () => {
    try {
      const res = await API.get("/notifications/unread-count");

      setCount(res.data.unread);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="notification-bell">
      <FaBell size={20} />

      {count > 0 && <span className="notification-badge">{count}</span>}
    </div>
  );
}

export default NotificationBell;
