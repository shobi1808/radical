
import { NavLink } from "react-router-dom";
import "./Sidebar.css";

const Sidebar = ({ isOpen, closeSidebar }) => {

  const menuItems = [
    {
      name: "Dashboard",
      path: "/",
      icon: "bi-grid",
    },
    {
      name: "Customers",
      path: "/customers",
      icon: "bi-people",
    },
    {
      name: "Staff",
      path: "/staff",
      icon: "bi-person-badge",
    },
    {
      name: "Appointments",
      path: "/appointments",
      icon: "bi-calendar-check",
    },
  ];

  return (
    <aside className={`app-sidebar ${isOpen ? "open" : ""}`}>

      <p className="sidebar-heading">
        MAIN MENU
      </p>

      <nav className="sidebar-menu">

        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === "/"}
            className="sidebar-link"
            onClick={closeSidebar}
          >
            <i className={`bi ${item.icon}`}></i>

            <span>{item.name}</span>
          </NavLink>
        ))}

      </nav>

    </aside>
  );
};

export default Sidebar;
