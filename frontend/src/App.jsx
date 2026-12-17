
import { BrowserRouter, Routes, Route } from "react-router-dom";

import MainLayout from "./Layout/MainLayout";


import Customers from "./pages/Customer/Customers";
import Staff from "./pages/staff/Staff";
import Appointments from "./pages/appointment/Appointments";


import "./App.css";
import Dashboard from "./pages/Dashboard/Dashboard";


const App = () => {
  return (
    <BrowserRouter>

      <Routes>

        <Route path="/" element={<MainLayout />}>
        <Route path="/" element={<Dashboard/>}/>

      

          <Route path="customers" element={<Customers />} />
          <Route path="staff"  element={<Staff/>}/>
          <Route path="appointments" element={<Appointments/>}/>


        </Route>

      </Routes>

    </BrowserRouter>
  );
};

export default App;
