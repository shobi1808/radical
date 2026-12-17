
import "./Header.css";

const Header = ({ toggleSidebar }) => {
  return (
    <header className="app-header">

      <div className="d-flex align-items-center gap-3">

        
        <button
          className="btn menu-button d-lg-none"
          onClick={toggleSidebar}
          aria-label="Open navigation menu"
        >
          <i className="bi bi-list"></i>
        </button>

        
        <div className="app-brand">
          <i className="bi bi-calendar2-check"></i>

          <span>Appointment Booking</span>
        </div>

      </div>

    
      <div className="admin-profile">
        <div className="admin-avatar">
          <i className="bi bi-person"></i>
        </div>

        <span className="d-none d-sm-block">
          Admin
        </span>
      </div>

    </header>
  );
};

export default Header;
