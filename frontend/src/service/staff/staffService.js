import { graphqlRequest } from "../api.js";



export const getStaff = async () => {

  const query = `
    query {
      staff {
        id
        name
        email
        phone
        role
      }
    }
  `;

  const data = await graphqlRequest(query);

  return data.staff;

};



export const addStaff = async (input) => {

  const query = `
    mutation ($input: StaffInput!) {
      addStaff(input: $input) {
        id
        name
        email
        phone
        role
      }
    }
  `;

  const data = await graphqlRequest(query, { input });

  return data.addStaff;

};


export const updateStaff = async (id, input) => {

  const query = `
    mutation ($id: ID!, $input: StaffInput!) {
      updateStaff(id: $id, input: $input) {
        id
        name
        email
        phone
        role
      }
    }
  `;

  const data = await graphqlRequest(query, {
    id,
    input,
  });

  return data.updateStaff;

};



export const deleteStaff = async (id) => {

  const query = `
    mutation ($id: ID!) {
      deleteStaff(id: $id)
    }
  `;

  const data = await graphqlRequest(query, { id });

  return data.deleteStaff;

};