import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

import CustomerForm from "../../component/customer/Form/CustomerForm";
import CustomerTable from "../../component/customer/Table/CustomerTable";
import SearchBar from "../../component/common/searchbar/SearchBar";

import { useCustomers } from "../../context/customer/CustomerContext";

import "./Customers.css";

const Customers = () => {

  const location = useLocation();
  const navigate = useNavigate();

  const {
    customers,
    loading,
    error,
    fetchCustomers,
    createCustomer,
    editCustomer: updateCustomer,
    removeCustomer,
  } = useCustomers();

  const [showForm, setShowForm] = useState(false);
  const [editCustomer, setEditCustomer] = useState(null);
  const [search, setSearch] = useState("");
  const [saving, setSaving] = useState(false);

  const [returnTo, setReturnTo] = useState(null);

  
  useEffect(() => {

    if (location.state?.openForm) {

      setEditCustomer(null);
      setShowForm(true);

     
      setReturnTo(
        location.state.returnTo === "/appointments"
          ? "/appointments"
          : null
      );

      navigate(location.pathname, {
        replace: true,
        state: null,
      });

    }

  }, [location.state, location.pathname, navigate]);


  
  const handleAdd = () => {
    setReturnTo(null);
    setEditCustomer(null);
    setShowForm(true);
  };


  
  const handleEdit = (customer) => {
    setReturnTo(null);
    setEditCustomer(customer);
    setShowForm(true);
  };


  
  const handleClose = () => {

    setShowForm(false);
    setEditCustomer(null);
    setReturnTo(null);

    if (returnTo) {
      navigate(returnTo, {
        replace: true,
      });
    }

  };


  
  const handleCancel = () => {

    if (saving) return;

    handleClose();

  };



  const handleSave = async (formData) => {

    if (saving) return;

    try {

      setSaving(true);

      if (editCustomer) {

        await updateCustomer(
          editCustomer.id,
          formData
        );

      } else {

        await createCustomer(formData);

      }

      const message = editCustomer
        ? "Customer updated successfully"
        : "Customer added successfully";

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
        title: "Operation failed",
        text: error.message,
      });

    } finally {

      setSaving(false);

    }
  };


 
  const handleDelete = async (id) => {

    const result = await Swal.fire({
      title: "Are you sure?",
      text: "This customer will be permanently deleted.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#dc3545",
      cancelButtonColor: "#6c757d",
      confirmButtonText: "Yes, delete",
    });

    if (!result.isConfirmed) return;

    try {

      await removeCustomer(id);

      if (editCustomer?.id === id) {
        handleClose();
      }

      Swal.fire({
        icon: "success",
        title: "Customer deleted successfully",
        timer: 2000,
        showConfirmButton: false,
        timerProgressBar: true,
      });

    } catch (error) {

      Swal.fire({
        icon: "error",
        title: "Delete failed",
        text: error.message,
      });

    }
  };


  
  const filteredCustomers = customers.filter((customer) =>

    customer.name.toLowerCase().includes(
      search.toLowerCase()
    ) ||

    customer.email.toLowerCase().includes(
      search.toLowerCase()
    )

  );


  return (

    <div className="container-fluid customers-page">

      <div className="d-flex flex-column flex-sm-row
        justify-content-between align-items-sm-center
        gap-3 mb-4">

        <h3 className="mb-0">Customers</h3>

        <button
          className="btn btn-primary"
          onClick={handleAdd}
        >
          <i className="bi bi-plus-lg me-2"></i>
          Add Customer
        </button>

      </div>


      <div className="card customers-card">

        <div className="card-body">

          <SearchBar
            search={search}
            setSearch={setSearch}
            placeholder="Search by name or email"
          />


          {loading ? (

            <div className="text-center py-5">

              <div
                className="spinner-border text-primary"
                role="status"
              ></div>

              <p className="mt-2 text-muted">
                Loading customers...
              </p>

            </div>

          ) : error ? (

            <div className="alert alert-danger mt-3">

              {error}

              <button
                className="btn btn-outline-danger btn-sm ms-3"
                onClick={fetchCustomers}
              >
                Retry
              </button>

            </div>

          ) : (

            <>

             <CustomerTable
  key={search}
  customers={filteredCustomers}
  onEdit={handleEdit}
  onDelete={handleDelete}
/>

              <p className="text-muted mb-0 mt-3">
                Total Customers: {filteredCustomers.length}
              </p>

            </>

          )}

        </div>

      </div>


      {showForm && (

        <CustomerForm
          editCustomer={editCustomer}
          onSave={handleSave}
          onClose={handleCancel}
          saving={saving}
        />

      )}

    </div>
  );
};

export default Customers;