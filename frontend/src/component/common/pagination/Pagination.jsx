import "./Pagination.css";

const Pagination = ({
  currentPage,
  totalItems,
  itemsPerPage,
  onPageChange,
  onItemsPerPageChange,
}) => {

  
  const totalPages = Math.max(
    1,
    Math.ceil(totalItems / itemsPerPage)
  );

  
  const startItem =
    totalItems === 0
      ? 0
      : (currentPage - 1) * itemsPerPage + 1;

  const endItem = Math.min(
    currentPage * itemsPerPage,
    totalItems
  );

  return (
    <div className="custom-pagination">


      
      <nav aria-label="Table pagination">

        <ul className="pagination pagination-sm mb-0">

          
          <li
            className={`page-item ${
              currentPage === 1 ? "disabled" : ""
            }`}
          >
            <button
              type="button"
              className="page-link"
              disabled={currentPage === 1}
              onClick={() =>
                onPageChange(currentPage - 1)
              }
            >
              <i className="bi bi-chevron-left"></i>
            </button>
          </li>

          
          {Array.from(
            { length: totalPages },
            (_, index) => index + 1
          ).map((page) => (

            <li
              key={page}
              className={`page-item ${
                currentPage === page ? "active" : ""
              }`}
            >
              <button
                type="button"
                className="page-link"
                aria-current={
                  currentPage === page ? "page" : undefined
                }
                onClick={() => onPageChange(page)}
              >
                {page}
              </button>
            </li>

          ))}

        
          <li
            className={`page-item ${
              currentPage === totalPages ? "disabled" : ""
            }`}
          >
            <button
              type="button"
              className="page-link"
              disabled={currentPage === totalPages}
              onClick={() =>
                onPageChange(currentPage + 1)
              }
            >
              <i className="bi bi-chevron-right"></i>
            </button>
          </li>

        </ul>

      </nav>

    </div>
  );
};

export default Pagination;