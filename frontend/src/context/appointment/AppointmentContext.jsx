import {
  createContext,
  useContext,
  useState,
  useEffect,
} from "react";

import {
  getAppointments,
  addAppointment,
  updateAppointment,
  cancelAppointment,
  deleteAppointment,
} from "../../service/appointment/appointmentService.js";

const AppointmentContext = createContext();

export const AppointmentProvider = ({ children }) => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");


  const fetchAppointments = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getAppointments();

      setAppointments(data);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  
  useEffect(() => {
    fetchAppointments();
  }, []);

  
  const createAppointment = async (formData) => {
    const newAppointment = await addAppointment(formData);

    setAppointments((prev) => [
      newAppointment,
      ...prev,
    ]);

    return newAppointment;
  };

  
  const editAppointment = async (id, formData) => {
    const updatedAppointment = await updateAppointment(
      id,
      formData
    );

    setAppointments((prev) =>
      prev.map((appointment) =>
        appointment.id === id
          ? updatedAppointment
          : appointment
      )
    );

    return updatedAppointment;
  };

  
  const cancelExistingAppointment = async (id) => {
    const cancelledAppointment = await cancelAppointment(id);

    setAppointments((prev) =>
      prev.map((appointment) =>
        appointment.id === id
          ? cancelledAppointment
          : appointment
      )
    );

    return cancelledAppointment;
  };

  
  const removeAppointment = async (id) => {
    const success = await deleteAppointment(id);

    if (success) {
      setAppointments((prev) =>
        prev.filter(
          (appointment) => appointment.id !== id
        )
      );
    }

    return success;
  };

  return (
    <AppointmentContext.Provider
      value={{
        appointments,
        loading,
        error,
        fetchAppointments,
        createAppointment,
        editAppointment,
        cancelExistingAppointment,
        removeAppointment,
      }}
    >
      {children}
    </AppointmentContext.Provider>
  );
};

export const useAppointments = () =>
  useContext(AppointmentContext);