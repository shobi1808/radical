import { useState, useEffect } from "react";
import Swal from "sweetalert2";

import "sweetalert2/dist/sweetalert2.min.css";
import "./StaffForm.css";

const StaffForm = ({ editStaff, onSave, onClose, saving }) => {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    role: "",
  });



  useEffect(() => {

    if (editStaff) {

      setFormData({
        name: editStaff.name,
        email: editStaff.email,
        phone: editStaff.phone,
        role: editStaff.role,
      });

    } else {

      setFormData({
        name: "",
        email: "",
        phone: "",
        role: "",
      });

    }

  }, [editStaff]);


  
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


  
  const handleSubmit = (e) => {

    e.preventDefault();

    const { name, email, phone, role } = formData;


    if (!name.trim()) {

      Swal.fire({
        icon: "warning",
        title: "Name is required",
      });

      return;
    }


    if (!email.trim()) {

      Swal.fire({
        icon: "warning",
        title: "Email is required",
      });

      return;
    }


    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email.trim())) {

      Swal.fire({
        icon: "warning",
        title: "Invalid email address",
      });

      return;
    }


    if (!phone.trim()) {

      Swal.fire({
        icon: "warning",
        title: "Phone number is required",
      });

      return;
    }


    if (!/^[0-9]{10}$/.test(phone.trim())) {

      Swal.fire({
        icon: "warning",
        title: "Invalid phone number",
        text: "Enter a valid 10-digit phone number",
      });

      return;
    }


    if (!role.trim()) {

      Swal.fire({
        icon: "warning",
        title: "Role is required",
      });

      return;
    }


    onSave({
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      role: role.trim(),
    });

  };


  return (

    <div className="staff-form-overlay">

      <div className="staff-form-card">

        <div className="staff-form-header">

          <h5 className="mb-0">
            {editStaff ? "Edit Staff" : "Add Staff"}
          </h5>

          <button
            type="button"
            className="btn-close"
            onClick={onClose}
            disabled={saving}
          ></button>

        </div>


        <form onSubmit={handleSubmit} noValidate>

          <div className="staff-form-body">

            <div className="row g-3">

              <div className="col-12 col-md-6">

                <label className="form-label">
                  Name <span className="text-danger">*</span>
                </label>

                <input
                  type="text"
                  name="name"
                  className="form-control"
                  placeholder="Enter staff name"
                  value={formData.name}
                  onChange={handleChange}
                />

              </div>


              <div className="col-12 col-md-6">

                <label className="form-label">
                  Email <span className="text-danger">*</span>
                </label>

                <input
                  type="email"
                  name="email"
                  className="form-control"
                  placeholder="Enter email"
                  value={formData.email}
                  onChange={handleChange}
                />

              </div>


              <div className="col-12 col-md-6">

                <label className="form-label">
                  Phone <span className="text-danger">*</span>
                </label>

                <input
                  type="tel"
                  name="phone"
                  className="form-control"
                  placeholder="Enter phone number"
                  maxLength={10}
                  inputMode="numeric"
                  value={formData.phone}
                  onChange={handleChange}
                />

              </div>


              <div className="col-12 col-md-6">

                <label className="form-label">
                  Role <span className="text-danger">*</span>
                </label>

                <input
                  type="text"
                  name="role"
                  className="form-control"
                  placeholder="Enter staff role"
                  value={formData.role}
                  onChange={handleChange}
                />

              </div>

            </div>

          </div>


          <div className="staff-form-footer">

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
                : editStaff
                  ? "Update Staff"
                  : "Save Staff"}
            </button>

          </div>

        </form>

      </div>

    </div>
  );
};

export default StaffForm;