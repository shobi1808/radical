import {
  createContext,
  useContext,
  useState,
  useEffect,
} from "react";

import {
  getStaff,
  addStaff,
  updateStaff,
  deleteStaff,
} from "../../service/staff/staffService";


const StaffContext = createContext();


export const StaffProvider = ({ children }) => {

  const [staff, setStaff] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");



  const fetchStaff = async () => {

    try {

      setLoading(true);
      setError("");

      const data = await getStaff();

      setStaff(data);

    } catch (error) {

      setError(error.message);

    } finally {

      setLoading(false);

    }

  };



  useEffect(() => {

    fetchStaff();

  }, []);


  
  const createStaff = async (formData) => {

    const newStaff = await addStaff(formData);

    setStaff((prev) => [
      newStaff,
      ...prev,
    ]);

    return newStaff;

  };


  
  const editStaff = async (id, formData) => {

    const updatedStaff = await updateStaff(id, formData);

    setStaff((prev) =>
      prev.map((member) =>
        member.id === id ? updatedStaff : member
      )
    );

    return updatedStaff;

  };


  
  const removeStaff = async (id) => {

    const success = await deleteStaff(id);

    if (success) {

      setStaff((prev) =>
        prev.filter((member) => member.id !== id)
      );

    }

    return success;

  };


  return (

    <StaffContext.Provider
      value={{
        staff,
        loading,
        error,
        fetchStaff,
        createStaff,
        editStaff,
        removeStaff,
      }}
    >

      {children}

    </StaffContext.Provider>

  );

};


export const useStaff = () => useContext(StaffContext);