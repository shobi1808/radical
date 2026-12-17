
import { useState } from "react";
import { Outlet } from "react-router-dom";

import Header from "../component/Header/Header";
import Sidebar from "../component/SideBar/SideBar";

import "./MainLayout.css";

const MainLayout = () => {

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  
  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  
  const closeSidebar = () => {
    setIsSidebarOpen(false);
  };

  return (
    <div className="main-layout">

      <Header toggleSidebar={toggleSidebar} />

      <Sidebar
        isOpen={isSidebarOpen}
        closeSidebar={closeSidebar}
      />

      
      {isSidebarOpen && (
        <div
          className="sidebar-overlay"
          onClick={closeSidebar}
        ></div>
      )}

      
      <main className="main-content">
        <Outlet />
      </main>

    </div>
  );
};

export default MainLayout;
