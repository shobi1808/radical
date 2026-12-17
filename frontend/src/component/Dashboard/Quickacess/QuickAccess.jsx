import { useNavigate } from "react-router-dom";
import "./QuickAccess.css";

const QuickAccess = ({ page = "dashboard" }) => {
  const navigate = useNavigate();

  const quickActions = [
    {
      title: "Add Customer",
      description: "Create a new customer",
      icon: "bi-person-plus",
      color: "blue",
      path: "/customers",
      openForm: true,
    },
    {
      title: "Add Staff",
      description: "Create a new staff member",
      icon: "bi-person-badge",
      color: "purple",
      path: "/staff",
      openForm: true,
    },
    {
      title: "Book Appointment",
      description: "Schedule a new appointment",
      icon: "bi-calendar-plus",
      color: "green",
      path: "/appointments",
      openForm: true,
    },
    {
      title: "View Appointments",
      description: "Manage all appointments",
      icon: "bi-calendar-week",
      color: "orange",
      path: "/appointments",
      openForm: false,
    },
  ];

 
  const filteredActions =
    page === "appointments"
      ? quickActions.filter(
          (action) =>
            action.path === "/customers" ||
            action.path === "/staff"
        )
      : quickActions;

  
  const handleNavigate = (action) => {
  navigate(action.path, {
    state: {
      openForm: action.openForm,

      returnTo:
        page === "appointments"
          ? "/appointments"
          : null,
    },
  });
};
  return (
    <div className="quick-access-section mb-4">
      <h5 className="mb-3">Quick Access</h5>

      <div className="row g-3">
        {filteredActions.map((action) => (
          <div
            className={
              page === "appointments"
                ? "col-12 col-sm-6"
                : "col-12 col-sm-6 col-xl-3"
            }
            key={action.title}
          >
            <button
              type="button"
              className="quick-access-card"
              onClick={() => handleNavigate(action)}
            >
              <div
                className={`quick-access-icon ${action.color}`}
              >
                <i className={`bi ${action.icon}`}></i>
              </div>

              <div className="quick-access-content">
                <h6>{action.title}</h6>
                <p>{action.description}</p>
              </div>

              <i className="bi bi-arrow-right quick-access-arrow"></i>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default QuickAccess;