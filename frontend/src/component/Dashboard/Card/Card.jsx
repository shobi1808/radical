import "./Card.css";

const Card = ({
  totalCustomers,
  totalStaff,
  pendingAppointments,
  completedAppointments,
}) => {
  const cardData = [
    {
      title: "Total Customers",
      count: totalCustomers,
      icon: "bi-people",
      color: "primary",
    },
    {
      title: "Total Staff",
      count: totalStaff,
      icon: "bi-person-badge",
      color: "info",
    },
    {
      title: "Pending Appointments",
      count: pendingAppointments,
      icon: "bi-clock",
      color: "warning",
    },
    {
      title: "Completed Appointments",
      count: completedAppointments,
      icon: "bi-check-circle",
      color: "success",
    },
  ];

  return (
    <div className="row g-3 mb-4">
      {cardData.map((card) => (
        <div
          className="col-12 col-sm-6 col-xl-3"
          key={card.title}
        >
          <div className="card dashboard-stat-card h-100">
            <div className="card-body">
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <p className="text-muted mb-2">
                    {card.title}
                  </p>

                  <h3 className="mb-0">
                    {card.count}
                  </h3>
                </div>

                <div
                  className={`dashboard-stat-icon text-${card.color} bg-${card.color}-subtle`}
                >
                  <i className={`bi ${card.icon}`}></i>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Card;