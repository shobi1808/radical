import SearchBar from "../../common/searchbar/SearchBar";
import AppointmentCalendar from "../calendar/AppointmnetCalendar";
import "./AppointmentFilters.css";

const AppointmentFilters = ({
  search,
  setSearch,
  statusFilter,
  setStatusFilter,
  dateFilter,
  setDateFilter,
}) => {
  const handleClear = () => {
    setSearch("");
    setStatusFilter("");
    setDateFilter("");
  };

  return (
    <div className="appointment-filters">

      <SearchBar
        search={search}
        setSearch={setSearch}
        placeholder="Search by title or customer"
      />

      <div className="row g-3 mt-1">

        
        <div className="col-12 col-sm-6 col-lg-3">
          <label className="form-label">Status</label>

          <select
            className="form-select"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="">All Status</option>
            <option value="Pending">Pending</option>
            <option value="Confirmed">Confirmed</option>
            <option value="Completed">Completed</option>
            <option value="Cancelled">Cancelled</option>
          </select>
        </div>

       
        <div className="col-12 col-sm-6 col-lg-3">
          <label className="form-label">Appointment Date</label>

                    <AppointmentCalendar
            type="date"
            value={dateFilter}
            onChange={setDateFilter}
            placeholder="Select appointment date"
            />
        </div>

     
        <div className="col-12 col-sm-6 col-lg-auto d-flex align-items-end">
          <button
            className="btn btn-outline-secondary clear-filter-btn"
            onClick={handleClear}
          >
            <i className="bi bi-arrow-counterclockwise me-2"></i>
            Clear Filters
          </button>
        </div>

      </div>
    </div>
  );
};

export default AppointmentFilters;