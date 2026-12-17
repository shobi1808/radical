import { graphqlRequest } from "../../service/api.js";

const appointmentFields = `
  id
  customerId
  staffId
  customerName
  staffName
  title
  description
  date
  time
  status
`;


export const getAppointments = async () => {
  const query = `
    query {
      appointments {
        ${appointmentFields}
      }
    }
  `;

  const data = await graphqlRequest(query);

  return data.appointments;
};

export const getAppointment = async (id) => {
  const query = `
    query ($id: ID!) {
      appointment(id: $id) {
        ${appointmentFields}
      }
    }
  `;

  const data = await graphqlRequest(query, { id });

  return data.appointment;
};

export const addAppointment = async (input) => {
  const query = `
    mutation ($input: AppointmentInput!) {
      addAppointment(input: $input) {
        ${appointmentFields}
      }
    }
  `;

  const data = await graphqlRequest(query, { input });

  return data.addAppointment;
};

export const updateAppointment = async (id, input) => {
  const query = `
    mutation ($id: ID!, $input: AppointmentInput!) {
      updateAppointment(id: $id, input: $input) {
        ${appointmentFields}
      }
    }
  `;

  const data = await graphqlRequest(query, {
    id,
    input,
  });

  return data.updateAppointment;
};


export const cancelAppointment = async (id) => {
  const query = `
    mutation ($id: ID!) {
      cancelAppointment(id: $id) {
        ${appointmentFields}
      }
    }
  `;

  const data = await graphqlRequest(query, { id });

  return data.cancelAppointment;
};


export const deleteAppointment = async (id) => {
  const query = `
    mutation ($id: ID!) {
      deleteAppointment(id: $id)
    }
  `;

  const data = await graphqlRequest(query, { id });

  return data.deleteAppointment;
};