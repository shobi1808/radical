import { useState, useEffect } from "react";

import Pagination from "../../common/pagination/Pagination";

import "./StaffTable.css";

const StaffTable = ({ staff, onEdit, onDelete }) => {

  
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);


  
  const totalPages = Math.max(
    1,
    Math.ceil(staff.length / itemsPerPage)
  );



  useEffect(() => {

    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }

  }, [currentPage, totalPages]);


  
  const startIndex =
    (Math.min(currentPage, totalPages) - 1) * itemsPerPage;


  
  const paginatedStaff = staff.slice(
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

        <table className="table table-hover align-middle staff-table">

          <thead className="table-light">

            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Role</th>
              <th>Actions</th>
            </tr>

          </thead>

          <tbody>

            {paginatedStaff.length > 0 ? (

              paginatedStaff.map((member, index) => (

                <tr key={member.id}>

                  <td>{startIndex + index + 1}</td>

                  <td>{member.name}</td>

                  <td>{member.email}</td>

                  <td>{member.phone}</td>

                  <td>{member.role}</td>

                  <td>

                    <button
                      className="btn btn-outline-primary btn-sm me-2"
                      onClick={() => onEdit(member)}
                    >
                      <i className="bi bi-pencil-square me-1"></i>
                      Edit
                    </button>

                    <button
                      className="btn btn-outline-danger btn-sm"
                      onClick={() => onDelete(member.id)}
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
                  colSpan={6}
                  className="text-center py-4 text-muted"
                >
                  No staff found
                </td>

              </tr>

            )}

          </tbody>

        </table>

      </div>


      
      <Pagination
        currentPage={Math.min(currentPage, totalPages)}
        totalItems={staff.length}
        itemsPerPage={itemsPerPage}
        onPageChange={handlePageChange}
        onItemsPerPageChange={handleItemsPerPageChange}
      />

    </>

  );

};

export default StaffTable;