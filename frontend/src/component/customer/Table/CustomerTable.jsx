import { useState, useEffect } from "react";

import Pagination from "../../common/pagination/Pagination";

import "./CustomerTable.css";

const CustomerTable = ({ customers, onEdit, onDelete }) => {

  
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);



  const totalPages = Math.max(
    1,
    Math.ceil(customers.length / itemsPerPage)
  );


  
  useEffect(() => {

    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }

  }, [currentPage, totalPages]);


  
  const startIndex =
    (Math.min(currentPage, totalPages) - 1) * itemsPerPage;


  
  const paginatedCustomers = customers.slice(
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

        <table className="table table-hover align-middle customer-table">

          <thead className="table-light">

            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Address</th>
              <th>Actions</th>
            </tr>

          </thead>

          <tbody>

            {paginatedCustomers.length > 0 ? (

              paginatedCustomers.map((customer, index) => (

                <tr key={customer.id}>

                  <td>{startIndex + index + 1}</td>

                  <td>{customer.name}</td>

                  <td>{customer.email}</td>

                  <td>{customer.phone}</td>

                  <td>{customer.address || "-"}</td>

                  <td>

                    <div className="d-flex gap-2">

                      <button
                        className="btn btn-sm btn-outline-primary"
                        onClick={() => onEdit(customer)}
                      >
                        Edit
                      </button>

                      <button
                        className="btn btn-sm btn-outline-danger"
                        onClick={() => onDelete(customer.id)}
                      >
                        Delete
                      </button>

                    </div>

                  </td>

                </tr>

              ))

            ) : (

              <tr>

                <td
                  colSpan={6}
                  className="text-center text-muted py-4"
                >
                  No customers found
                </td>

              </tr>

            )}

          </tbody>

        </table>

      </div>


    
      <Pagination
        currentPage={Math.min(currentPage, totalPages)}
        totalItems={customers.length}
        itemsPerPage={itemsPerPage}
        onPageChange={handlePageChange}
        onItemsPerPageChange={handleItemsPerPageChange}
      />

    </>

  );

};

export default CustomerTable;