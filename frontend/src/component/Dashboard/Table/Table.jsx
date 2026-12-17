import StatusBadge from "../../common/statusbadge/StatusBadge";
import "./Table.css";

const Table = ({ appointments }) => {
  
  const formatDate = (date) => {
    if (!date) return "-";

    const [year, month, day] = date.split("-");

    return `${day}/${month}/${year}`;
  };

  
  const formatTime = (time) => {
    if (!time) return "-";

    const [hours, minutes] = time.split(":");

    const hour = Number(hours);

    const period = hour >= 12 ? "PM" : "AM";

    const formattedHour = String(
      hour % 12 || 12
    ).padStart(2, "0");

    return `${formattedHour}:${minutes} ${period}`;
  };

  return (
    <div className="card upcoming-appointments-card">
      <div className="card-body">
        <h5 className="mb-3">
          Upcoming Appointments
        </h5>

        <div className="table-responsive">
          <table className="table table-hover align-middle mb-0">
            <thead className="table-light">
              <tr>
                <th>#</th>
                <th>Title</th>
                <th>Customer</th>
                <th>Date</th>
                <th>Time</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {appointments.length > 0 ? (
                appointments.map((appointment, index) => (
                  <tr key={appointment.id}>
                    <td>{index + 1}</td>

                    <td>{appointment.title}</td>

                    <td>{appointment.customerName}</td>

                    <td>
                      {formatDate(appointment.date)}
                    </td>

                    <td>
                      {formatTime(appointment.time)}
                    </td>

                    <td>
                      <StatusBadge
                        status={appointment.status}
                      />
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="6"
                    className="text-center text-muted py-4"
                  >
                    No upcoming appointments found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Table;