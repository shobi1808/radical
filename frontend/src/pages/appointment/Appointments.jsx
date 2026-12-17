import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

import AppointmentForm from "../../component/appointment/Form/AppointmentForm";
import AppointmentTable from "../../component/appointment/Table/AppointmentTable";
import AppointmentFilters from "../../component/appointment/Filters/AppointmentFilters";
import QuickAccess from "../../component/Dashboard/Quickacess/QuickAccess";

import { useAppointments } from "../../context/appointment/AppointmentContext";

import "./Appointments.css";

const Appointments = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const {
    appointments,
    loading,
    error,
    fetchAppointments,
    createAppointment,
    editAppointment: updateExistingAppointment,
    cancelExistingAppointment,
    removeAppointment,
  } = useAppointments();

  const [showForm, setShowForm] = useState(false);
  const [editAppointment, setEditAppointment] = useState(null);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [dateFilter, setDateFilter] = useState("");
  const [saving, setSaving] = useState(false);

 
  useEffect(() => {
    if (location.state?.openForm) {
      setEditAppointment(null);
      setShowForm(true);

      navigate(location.pathname, {
        replace: true,
        state: null,
      });
    }
  }, [location.state, location.pathname, navigate]);

  
  const handleAdd = () => {
    setEditAppointment(null);
    setShowForm(true);
  };


  const handleEdit = (appointment) => {
    setEditAppointment(appointment);
    setShowForm(true);
  };


  const handleClose = () => {
    setShowForm(false);
    setEditAppointment(null);
  };

 
  const handleSave = async (formData) => {
    try {
      setSaving(true);

      if (editAppointment) {
        await updateExistingAppointment(
          editAppointment.id,
          formData
        );
      } else {
        await createAppointment(formData);
      }

      const message = editAppointment
        ? "Appointment updated successfully"
        : "Appointment added successfully";

      handleClose();

      Swal.fire({
        icon: "success",
        title: message,
        timer: 2000,
        showConfirmButton: false,
        timerProgressBar: true,
      });
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Unable to save appointment",
        text: error.message,
      });
    } finally {
      setSaving(false);
    }
  };

  
  const handleCancel = async (id) => {
    const result = await Swal.fire({
      title: "Cancel Appointment?",
      text: "The appointment status will be changed to Cancelled.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#dc3545",
      cancelButtonColor: "#6c757d",
      confirmButtonText: "Yes, cancel appointment",
    });

    if (result.isConfirmed) {
      try {
        await cancelExistingAppointment(id);

        Swal.fire({
          icon: "success",
          title: "Appointment cancelled successfully",
          timer: 2000,
          showConfirmButton: false,
          timerProgressBar: true,
        });
      } catch (error) {
        Swal.fire({
          icon: "error",
          title: "Unable to cancel appointment",
          text: error.message,
        });
      }
    }
  };

  
  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "This appointment will be permanently deleted.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#dc3545",
      cancelButtonColor: "#6c757d",
      confirmButtonText: "Yes, delete",
    });

    if (result.isConfirmed) {
      try {
        await removeAppointment(id);

        Swal.fire({
          icon: "success",
          title: "Appointment deleted successfully",
          timer: 2000,
          showConfirmButton: false,
          timerProgressBar: true,
        });
      } catch (error) {
        Swal.fire({
          icon: "error",
          title: "Unable to delete appointment",
          text: error.message,
        });
      }
    }
  };

  
  const filteredAppointments = appointments.filter(
    (appointment) => {
      const searchValue = search.trim().toLowerCase();

      const matchesSearch =
        appointment.title
          .toLowerCase()
          .includes(searchValue) ||
        appointment.customerName
          .toLowerCase()
          .includes(searchValue);

      const matchesStatus =
        statusFilter === "" ||
        appointment.status === statusFilter;

      const matchesDate =
        dateFilter === "" ||
        appointment.date === dateFilter;

      return (
        matchesSearch &&
        matchesStatus &&
        matchesDate
      );
    }
  );

  return (
    <div className="container-fluid appointments-page">

    
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3 mb-4">

        <h3 className="mb-0">Appointments</h3>

        <button
          className="btn btn-primary"
          onClick={handleAdd}
        >
          <i className="bi bi-plus-lg me-2"></i>
          Add Appointment
        </button>

      </div>

      
      <QuickAccess page="appointments" />

    
      <div className="card appointments-card">

        <div className="card-body">

        
          <AppointmentFilters
            search={search}
            setSearch={setSearch}
            statusFilter={statusFilter}
            setStatusFilter={setStatusFilter}
            dateFilter={dateFilter}
            setDateFilter={setDateFilter}
          />

          {loading ? (
            <p className="text-center text-muted py-4">
              Loading appointments...
            </p>
          ) : error ? (
            <div className="alert alert-danger">

              <p className="mb-2">{error}</p>

              <button
                className="btn btn-outline-danger btn-sm"
                onClick={fetchAppointments}
              >
                Retry
              </button>

            </div>
          ) : (
            <>

              
            <AppointmentTable
  key={JSON.stringify([search, statusFilter, dateFilter])}
  appointments={filteredAppointments}
  onEdit={handleEdit}
  onCancel={handleCancel}
  onDelete={handleDelete}
/>

              
              <p className="text-muted mb-0 mt-3">
                Total Appointments:{" "}
                {filteredAppointments.length}
              </p>

            </>
          )}

        </div>

      </div>

      
      {showForm && (
        <AppointmentForm
          editAppointment={editAppointment}
          onSave={handleSave}
          onClose={handleClose}
          saving={saving}
        />
      )}

    </div>
  );
};

export default Appointments;