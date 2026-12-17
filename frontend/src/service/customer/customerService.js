
import { graphqlRequest } from "../api.js";


export const getCustomers = async () => {

  const query = `
    query {
      customers {
        id
        name
        email
        phone
        address
      }
    }
  `;

  const data = await graphqlRequest(query);

  return data.customers;
};



export const addCustomer = async (input) => {

  const query = `
    mutation ($input: CustomerInput!) {
      addCustomer(input: $input) {
        id
        name
        email
        phone
        address
      }
    }
  `;

  const data = await graphqlRequest(query, { input });

  return data.addCustomer;
};



export const updateCustomer = async (id, input) => {

  const query = `
    mutation ($id: ID!, $input: CustomerInput!) {
      updateCustomer(id: $id, input: $input) {
        id
        name
        email
        phone
        address
      }
    }
  `;

  const data = await graphqlRequest(query, {
    id,
    input,
  });

  return data.updateCustomer;
};


export const deleteCustomer = async (id) => {

  const query = `
    mutation ($id: ID!) {
      deleteCustomer(id: $id)
    }
  `;

  const data = await graphqlRequest(query, { id });

  return data.deleteCustomer;
};
