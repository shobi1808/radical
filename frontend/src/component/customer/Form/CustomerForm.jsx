
import { useState, useEffect } from "react";
import Swal from "sweetalert2";
import "sweetalert2/dist/sweetalert2.min.css";
import "./CustomerForm.css";

const CustomerForm = ({ editCustomer, onSave, onClose }) => {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
  });

  
  useEffect(() => {
    if (editCustomer) {
      setFormData({
        name: editCustomer.name,
        email: editCustomer.email,
        phone: editCustomer.phone,
        address: editCustomer.address || "",
      });
    } else {
      setFormData({
        name: "",
        email: "",
        phone: "",
        address: "",
      });
    }
  }, [editCustomer]);

  
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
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

    const { name, email, phone, address } = formData;

    
    if (!name.trim()) {
      Swal.fire({
        icon: "warning",
        title: "Name Required",
        text: "Please enter customer name.",
        confirmButtonColor: "#2563eb",
      });

      return;
    }

    
    if (!email.trim()) {
      Swal.fire({
        icon: "warning",
        title: "Email Required",
        text: "Please enter email address.",
        confirmButtonColor: "#2563eb",
      });

      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      Swal.fire({
        icon: "warning",
        title: "Invalid Email",
        text: "Please enter a valid email address.",
        confirmButtonColor: "#2563eb",
      });

      return;
    }

    
    if (!phone.trim()) {
      Swal.fire({
        icon: "warning",
        title: "Phone Required",
        text: "Please enter phone number.",
        confirmButtonColor: "#2563eb",
      });

      return;
    }

    if (!/^[0-9]{10}$/.test(phone.trim())) {
      Swal.fire({
        icon: "warning",
        title: "Invalid Phone Number",
        text: "Please enter a valid 10-digit phone number.",
        confirmButtonColor: "#2563eb",
      });

      return;
    }

    onSave({
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      address: address.trim(),
    });
  };

  return (
    <div className="customer-form-overlay">

      <div
        className="card customer-form-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="customer-form-title"
      >

        
        <div className="customer-form-header">

          <h5 id="customer-form-title">
            {editCustomer ? "Edit Customer" : "Add Customer"}
          </h5>

          <button
            type="button"
            className="btn-close"
            onClick={onClose}
            aria-label="Close"
          />

        </div>

       
        <form onSubmit={handleSubmit} noValidate>

          <div className="customer-form-body">

            <div className="row g-3">

             
              <div className="col-12 col-md-6">

                <label htmlFor="name" className="form-label">
                  Name <span className="text-danger">*</span>
                </label>

                <input
                  type="text"
                  id="name"
                  name="name"
                  className="form-control"
                  placeholder="Enter customer name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />

              </div>

             
              <div className="col-12 col-md-6">

                <label htmlFor="email" className="form-label">
                  Email <span className="text-danger">*</span>
                </label>

                <input
                  type="email"
                  id="email"
                  name="email"
                  className="form-control"
                  placeholder="Enter email address"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />

              </div>

              
              <div className="col-12 col-md-6">

                <label htmlFor="phone" className="form-label">
                  Phone <span className="text-danger">*</span>
                </label>

                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  className="form-control"
                  placeholder="Enter phone number"
                  value={formData.phone}
                  onChange={handleChange}
                  maxLength={10}
                  inputMode="numeric"
                  required
                />

              </div>

             
              <div className="col-12 col-md-6">

                <label htmlFor="address" className="form-label">
                  Address
                </label>

                <input
                  type="text"
                  id="address"
                  name="address"
                  className="form-control"
                  placeholder="Enter customer address"
                  value={formData.address}
                  onChange={handleChange}
                />

              </div>

            </div>

          </div>

         
          <div className="customer-form-footer">

            <button
              type="button"
              className="btn btn-outline-secondary"
              onClick={onClose}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="btn btn-primary"
            >
              {editCustomer
                ? "Update Customer"
                : "Save Customer"}
            </button>

          </div>

        </form>

      </div>

    </div>
  );
};

export default CustomerForm;
