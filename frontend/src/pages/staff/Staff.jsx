import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

import StaffForm from "../../component/staff/Form/StaffForm";
import StaffTable from "../../component/staff/Table/StaffTable";
import SearchBar from "../../component/common/searchbar/SearchBar";

import { useStaff } from "../../context/staff/StaffContext";

import "./Staff.css";

const Staff = () => {

  const location = useLocation();
  const navigate = useNavigate();

  
  const {
    staff,
    loading,
    error,
    fetchStaff,
    createStaff,
    editStaff: updateStaff,
    removeStaff,
  } = useStaff();

  const [showForm, setShowForm] = useState(false);
  const [editStaff, setEditStaff] = useState(null);
  const [search, setSearch] = useState("");
  const [saving, setSaving] = useState(false);

  
  const [returnTo, setReturnTo] = useState(null);


  
  useEffect(() => {

    if (location.state?.openForm) {

      setEditStaff(null);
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
    setEditStaff(null);
    setShowForm(true);

  };


 
  const handleEdit = (member) => {

    setReturnTo(null);
    setEditStaff(member);
    setShowForm(true);

  };


  
  const handleClose = () => {

    setShowForm(false);
    setEditStaff(null);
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

      if (editStaff) {

        await updateStaff(editStaff.id, formData);

      } else {

        await createStaff(formData);

      }

      const message = editStaff
        ? "Staff updated successfully"
        : "Staff added successfully";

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
      text: "This staff member will be permanently deleted.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#dc3545",
      cancelButtonColor: "#6c757d",
      confirmButtonText: "Yes, delete",
    });

    if (!result.isConfirmed) return;

    try {

      await removeStaff(id);

      if (editStaff?.id === id) {
        handleClose();
      }

      Swal.fire({
        icon: "success",
        title: "Staff deleted successfully",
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


  
  const filteredStaff = staff.filter((member) =>

    member.name.toLowerCase().includes(
      search.toLowerCase()
    ) ||

    member.email.toLowerCase().includes(
      search.toLowerCase()
    )

  );


  return (

    <div className="container-fluid staff-page">

      <div className="d-flex flex-column flex-sm-row
        justify-content-between align-items-sm-center
        gap-3 mb-4">

        <h3 className="mb-0">Staff</h3>

        <button
          className="btn btn-primary"
          onClick={handleAdd}
        >
          <i className="bi bi-plus-lg me-2"></i>
          Add Staff
        </button>

      </div>


      <div className="card staff-card">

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

              <p className="text-muted mt-2">
                Loading staff...
              </p>

            </div>

          ) : error ? (

            <div className="alert alert-danger mt-3">

              <p className="mb-2">{error}</p>

              <button
                className="btn btn-outline-danger btn-sm"
                onClick={fetchStaff}
              >
                Retry
              </button>

            </div>

          ) : (

            <>

              <StaffTable
  key={search}
  staff={filteredStaff}
  onEdit={handleEdit}
  onDelete={handleDelete}
/>

              <p className="text-muted mb-0 mt-3">
                Total Staff: {filteredStaff.length}
              </p>

            </>

          )}

        </div>

      </div>


      {showForm && (

        <StaffForm
          editStaff={editStaff}
          onSave={handleSave}
          onClose={handleCancel}
          saving={saving}
        />

      )}

    </div>

  );

};

export default Staff;