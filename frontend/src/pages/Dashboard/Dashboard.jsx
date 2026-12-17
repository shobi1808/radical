import Cards from "../../component/Dashboard/Card/Card";
import QuickAccess from "../../component/Dashboard/Quickacess/QuickAccess";
import UpcomingTable from "../../component/Dashboard/Table/Table";

import { useCustomers } from "../../context/customer/CustomerContext";
import { useStaff } from "../../context/staff/StaffContext";
import { useAppointments } from "../../context/appointment/AppointmentContext";

import "./Dashboard.css";

const Dashboard = () => {
  const { customers } = useCustomers();
  const { staff } = useStaff();
  const { appointments, loading, error, fetchAppointments } =
    useAppointments();

 
  const totalCustomers = customers.length;

  const totalStaff = staff.length;


  const pendingAppointments = appointments.filter(
    (appointment) => appointment.status === "Pending"
  ).length;

 
  const completedAppointments = appointments.filter(
    (appointment) => appointment.status === "Completed"
  ).length;

  
  const upcomingAppointments = appointments
    .filter((appointment) => {
      const appointmentDateTime = new Date(
        `${appointment.date}T${appointment.time}:00+05:30`
      );

      return (
        appointmentDateTime > new Date() &&
        (appointment.status === "Pending" ||
          appointment.status === "Confirmed")
      );
    })
    .sort((a, b) => {
      const firstDate = new Date(
        `${a.date}T${a.time}:00+05:30`
      );

      const secondDate = new Date(
        `${b.date}T${b.time}:00+05:30`
      );

      return firstDate - secondDate;
    })
    .map((appointment) => ({
      ...appointment,
      customerName:
        customers.find(
          (customer) =>
            String(customer.id) === String(appointment.customerId)
        )?.name || appointment.customerName,
    }));

  return (
    <div className="container-fluid dashboard-page">
      <div className="mb-4">
        <h3 className="mb-1">Dashboard</h3>

        <p className="text-muted mb-0">
          Welcome, Admin! Here's your appointment overview.
        </p>
      </div>

      <Cards
        totalCustomers={totalCustomers}
        totalStaff={totalStaff}
        pendingAppointments={pendingAppointments}
        completedAppointments={completedAppointments}
      />

      <QuickAccess />

      {loading ? (
        <p className="text-center text-muted py-4">
          Loading appointments...
        </p>
      ) : error ? (
        <div className="alert alert-danger">
          <p>{error}</p>

          <button
            className="btn btn-outline-danger btn-sm"
            onClick={fetchAppointments}
          >
            Retry
          </button>
        </div>
      ) : (
        <UpcomingTable appointments={upcomingAppointments} />
      )}
    </div>
  );
};

export default Dashboard;