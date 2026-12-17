
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";

import "./index.css";
import App from "./App.jsx";

import { CustomerProvider } from "../src/context/customer/CustomerContext.jsx";
import { StaffProvider } from "../src/context/staff/StaffContext.jsx";
import { AppointmentProvider } from "./context/appointment/AppointmentContext.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>

    <CustomerProvider>
      <StaffProvider>
        <AppointmentProvider>
            <App />
            </AppointmentProvider>
            </StaffProvider>
  
    </CustomerProvider>

  </StrictMode>
);
