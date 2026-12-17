import { useState, useEffect } from "react";

import StatusBadge from "../../common/statusbadge/StatusBadge";
import Pagination from "../../common/pagination/Pagination";

import "./AppointmentTable.css";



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


const AppointmentTable = ({
  appointments,
  onEdit,
  onCancel,
  onDelete,
}) => {

  
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);


  
  const totalPages = Math.max(
    1,
    Math.ceil(appointments.length / itemsPerPage)
  );


  
  useEffect(() => {

    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }

  }, [currentPage, totalPages]);


  
  const startIndex =
    (Math.min(currentPage, totalPages) - 1) * itemsPerPage;


  
  const paginatedAppointments = appointments.slice(
    startIndex,
    startIndex + itemsPerPage
  );


  
  const handlePageChange = (page) => {

    setCurrentPage(page);

  };


  
  const handleItemsPerPageChange = (value) => {

    setItemsPerPage(value);
    setCurrentPage(1);

  };


  return (

    <>

      
      <div className="table-responsive mt-3">

        <table className="table table-hover align-middle appointment-table">

          <thead className="table-light">

            <tr>
              <th>#</th>
              <th>Title</th>
              <th>Customer</th>
              <th>Staff</th>
              <th>Date</th>
              <th>Time</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>

          </thead>

          <tbody>

            {paginatedAppointments.length > 0 ? (

              paginatedAppointments.map((appointment, index) => (

                <tr key={appointment.id}>

                  <td>{startIndex + index + 1}</td>

                  <td>{appointment.title}</td>

                  <td>{appointment.customerName}</td>

                  <td>{appointment.staffName}</td>

                  <td>{formatDate(appointment.date)}</td>

                  <td>{formatTime(appointment.time)}</td>

                  <td>

                    <StatusBadge status={appointment.status} />

                  </td>

                  <td>

                    <button
                      className="btn btn-outline-primary btn-sm me-2"
                      onClick={() => onEdit(appointment)}
                    >
                      <i className="bi bi-pencil-square me-1"></i>
                      Edit
                    </button>

                    <button
                      className="btn btn-outline-warning btn-sm me-2"
                      onClick={() => onCancel(appointment.id)}
                      disabled={appointment.status === "Cancelled"}
                    >
                      <i className="bi bi-x-circle me-1"></i>
                      Cancel
                    </button>

                    <button
                      className="btn btn-outline-danger btn-sm"
                      onClick={() => onDelete(appointment.id)}
                    >
                      <i className="bi bi-trash me-1"></i>
                      Delete
                    </button>

                  </td>

                </tr>

              ))

            ) : (

              <tr>

                <td
                  colSpan={8}
                  className="text-center py-4 text-muted"
                >
                  No appointments found
                </td>

              </tr>

            )}

          </tbody>

        </table>

      </div>


      
      <Pagination
        currentPage={Math.min(currentPage, totalPages)}
        totalItems={appointments.length}
        itemsPerPage={itemsPerPage}
        onPageChange={handlePageChange}
        onItemsPerPageChange={handleItemsPerPageChange}
      />

    </>

  );

};

export default AppointmentTable;