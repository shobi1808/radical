
import {
  createContext,
  useContext,
  useState,
  useEffect,
} from "react";

import {
  getCustomers,
  addCustomer,
  updateCustomer,
  deleteCustomer,
} from "../../service/customer/customerService";


const CustomerContext = createContext();


export const CustomerProvider = ({ children }) => {

  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");


  
  const fetchCustomers = async () => {

    try {
      setLoading(true);
      setError("");

      const data = await getCustomers();

      setCustomers(data);

    } catch (error) {

      setError(error.message);

    } finally {

      setLoading(false);

    }
  };


  
  useEffect(() => {
    fetchCustomers();
  }, []);


  
  const createCustomer = async (formData) => {

    const newCustomer = await addCustomer(formData);

    setCustomers((prev) => [
      newCustomer,
      ...prev,
    ]);

    return newCustomer;
  };


  
  const editCustomer = async (id, formData) => {

    const updatedCustomer = await updateCustomer(id, formData);

    setCustomers((prev) =>
      prev.map((customer) =>
        customer.id === id
          ? updatedCustomer
          : customer
      )
    );

    return updatedCustomer;
  };


  
  const removeCustomer = async (id) => {

    const success = await deleteCustomer(id);

    if (success) {
      setCustomers((prev) =>
        prev.filter((customer) => customer.id !== id)
      );
    }

    return success;
  };


  return (
    <CustomerContext.Provider
      value={{
        customers,
        loading,
        error,
        fetchCustomers,
        createCustomer,
        editCustomer,
        removeCustomer,
      }}
    >
      {children}
    </CustomerContext.Provider>
  );
};


export const useCustomers = () => {
  return useContext(CustomerContext);
};
