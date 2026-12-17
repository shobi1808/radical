import { useState, useEffect } from "react";
import Swal from "sweetalert2";

import "sweetalert2/dist/sweetalert2.min.css";

import { useCustomers } from "../../../context/customer/CustomerContext";
import { useStaff } from "../../../context/staff/StaffContext";

import AppointmentCalendar from "../calendar/AppointmnetCalendar";
import SearchSelect from "../../common/searchselect/SearchSelect";

import "./AppointmentForm.css";

const AppointmentForm = ({
  editAppointment,
  onSave,
  onClose,
  saving,
}) => {
  const { customers } = useCustomers();
  const { staff } = useStaff();

  const [formData, setFormData] = useState({
    customerId: "",
    staffId: "",
    title: "",
    description: "",
    date: "",
    time: "",
    status: "Pending",
  });



  const customerOptions = customers.map((customer) => ({
    value: String(customer.id),
    label: customer.name,
    email: customer.email,
    phone: customer.phone,
  }));


  
  const staffOptions = staff.map((member) => ({
    value: String(member.id),
    label: member.name,
    email: member.email,
    phone: member.phone,
    role: member.role,
  }));


  
  useEffect(() => {
    if (editAppointment) {
      setFormData({
        customerId: String(editAppointment.customerId),
        staffId: String(editAppointment.staffId),
        title: editAppointment.title,
        description: editAppointment.description || "",
        date: editAppointment.date,
        time: editAppointment.time,
        status: editAppointment.status,
      });
    } else {
      setFormData({
        customerId: "",
        staffId: "",
        title: "",
        description: "",
        date: "",
        time: "",
        status: "Pending",
      });
    }
  }, [editAppointment]);

  
  useEffect(() => {
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // 
  const getTodayDate = () => {
    const today = new Date();

    const year = today.getFullYear();

    const month = String(
      today.getMonth() + 1
    ).padStart(2, "0");

    const day = String(
      today.getDate()
    ).padStart(2, "0");

    return `${year}-${month}-${day}`;
  };

  
  const filterAvailableTime = (selectedTime) => {
    if (formData.date !== getTodayDate()) {
      return true;
    }

    const currentTime = new Date();

    const appointmentTime = new Date();

    appointmentTime.setHours(
      selectedTime.getHours(),
      selectedTime.getMinutes(),
      0,
      0
    );

    return appointmentTime > currentTime;
  };

  
  const isScheduleChanged = (date, time) => {
    return (
      !editAppointment ||
      date !== editAppointment.date ||
      time !== editAppointment.time
    );
  };

  
  const handleSubmit = (e) => {
    e.preventDefault();

    if (saving) return;

    const {
      customerId,
      staffId,
      title,
      description,
      date,
      time,
      status,
    } = formData;

    
    if (!customerId) {
      Swal.fire({
        icon: "warning",
        title: "Please select a customer",
      });

      return;
    }

    
    if (!staffId) {
      Swal.fire({
        icon: "warning",
        title: "Please select a staff member",
      });

      return;
    }

    
    if (!title.trim()) {
      Swal.fire({
        icon: "warning",
        title: "Appointment title is required",
      });

      return;
    }

    
    if (!date) {
      Swal.fire({
        icon: "warning",
        title: "Appointment date is required",
      });

      return;
    }

    
    if (!time) {
      Swal.fire({
        icon: "warning",
        title: "Appointment time is required",
      });

      return;
    }

    
    if (!status) {
      Swal.fire({
        icon: "warning",
        title: "Appointment status is required",
      });

      return;
    }

    
    if (isScheduleChanged(date, time)) {
      
      if (date < getTodayDate()) {
        Swal.fire({
          icon: "warning",
          title: "Invalid Appointment Date",
          text: "Appointment date cannot be in the past.",
        });

        return;
      }

      
      const selectedDateTime = new Date(
        `${date}T${time}:00`
      );

      if (
        Number.isNaN(selectedDateTime.getTime()) ||
        selectedDateTime <= new Date()
      ) {
        Swal.fire({
          icon: "warning",
          title: "Invalid Appointment Time",
          text: "Please select a future date and time.",
        });

        return;
      }
    }

    
    const selectedCustomer = customers.find(
      (customer) => String(customer.id) === customerId
    );

    
    const selectedStaff = staff.find(
      (member) => String(member.id) === staffId
    );

    if (!selectedCustomer || !selectedStaff) {
      Swal.fire({
        icon: "warning",
        title: "Invalid customer or staff selection",
      });

      return;
    }

    
    onSave({
      customerId,
      staffId,
      title: title.trim(),
      description: description.trim(),
      date,
      time,
      status,
    });
  };

  return (
    <div className="appointment-form-overlay">
      <div className="appointment-form-card">

        
        <div className="appointment-form-header">
          <h5 className="mb-0">
            {editAppointment
              ? "Edit Appointment"
              : "Add Appointment"}
          </h5>

          <button
            type="button"
            className="btn-close"
            onClick={onClose}
            disabled={saving}
          ></button>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <div className="appointment-form-body">
            <div className="row g-3">

              
              <div className="col-12 col-md-6">
                <label className="form-label">
                  Customer{" "}
                  <span className="text-danger">*</span>
                </label>

                <SearchSelect
                  options={customerOptions}
                  value={formData.customerId}
                  onChange={(value) =>
                    setFormData((prev) => ({
                      ...prev,
                      customerId: value,
                    }))
                  }
                  placeholder="Search or select customer"
                />
              </div>

              
              <div className="col-12 col-md-6">
                <label className="form-label">
                  Staff{" "}
                  <span className="text-danger">*</span>
                </label>

                <SearchSelect
                  options={staffOptions}
                  value={formData.staffId}
                  onChange={(value) =>
                    setFormData((prev) => ({
                      ...prev,
                      staffId: value,
                    }))
                  }
                  placeholder="Search or select staff"
                />
              </div>

            
              <div className="col-12">
                <label className="form-label">
                  Appointment Title{" "}
                  <span className="text-danger">*</span>
                </label>

                <input
                  type="text"
                  name="title"
                  className="form-control"
                  placeholder="Enter appointment title"
                  value={formData.title}
                  onChange={handleChange}
                />
              </div>

              
              <div className="col-12">
                <label className="form-label">
                  Description
                </label>

                <textarea
                  name="description"
                  className="form-control"
                  placeholder="Enter appointment description"
                  rows={3}
                  value={formData.description}
                  onChange={handleChange}
                />
              </div>

              
              <div className="col-12 col-md-6">
                <label className="form-label">
                  Appointment Date{" "}
                  <span className="text-danger">*</span>
                </label>

                <AppointmentCalendar
                  type="date"
                  value={formData.date}
                  onChange={(value) =>
                    setFormData((prev) => ({
                      ...prev,
                      date: value,
                      time:
                        value === prev.date
                          ? prev.time
                          : "",
                    }))
                  }
                  placeholder="Select appointment date"
                  minDate={new Date()}
                />
              </div>

              
              <div className="col-12 col-md-6">
                <label className="form-label">
                  Appointment Time{" "}
                  <span className="text-danger">*</span>
                </label>

                <AppointmentCalendar
                  type="time"
                  value={formData.time}
                  onChange={(value) =>
                    setFormData((prev) => ({
                      ...prev,
                      time: value,
                    }))
                  }
                  placeholder="Select appointment time"
                  filterTime={filterAvailableTime}
                />
              </div>

            
              <div className="col-12">
                <label className="form-label">
                  Status{" "}
                  <span className="text-danger">*</span>
                </label>

                <select
                  name="status"
                  className="form-select"
                  value={formData.status}
                  onChange={handleChange}
                >
                  <option value="Pending">
                    Pending
                  </option>

                  <option value="Confirmed">
                    Confirmed
                  </option>

                  <option value="Completed">
                    Completed
                  </option>

                  <option value="Cancelled">
                    Cancelled
                  </option>
                </select>
              </div>

            </div>
          </div>

          
          <div className="appointment-form-footer">
            <button
              type="button"
              className="btn btn-outline-secondary"
              onClick={onClose}
              disabled={saving}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="btn btn-primary"
              disabled={saving}
            >
              {saving
                ? "Saving..."
                : editAppointment
                ? "Update Appointment"
                : "Save Appointment"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AppointmentForm;