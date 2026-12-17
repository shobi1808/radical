const StatusBadge = ({ status }) => {
  const statusColors = {
    Pending: "text-bg-warning",
    Confirmed: "text-bg-primary",
    Completed: "text-bg-success",
    Cancelled: "text-bg-danger",
  };

  return (
    <span
      className={`badge ${statusColors[status] || "text-bg-secondary"}`}
    >
      {status}
    </span>
  );
};

export default StatusBadge;