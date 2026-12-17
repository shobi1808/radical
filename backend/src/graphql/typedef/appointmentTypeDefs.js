const appointmentTypeDefs = `#graphql

  enum AppointmentStatus {
    Pending
    Confirmed
    Completed
    Cancelled
  }

  type Appointment {
    id: ID!
    customerId: ID!
    staffId: ID!
    customerName: String!
    staffName: String!
    title: String!
    description: String
    date: String!
    time: String!
    status: AppointmentStatus!
  }

  input AppointmentInput {
    customerId: ID!
    staffId: ID!
    title: String!
    description: String
    date: String!
    time: String!
    status: AppointmentStatus! = Pending
  }

  extend type Query {
    appointments: [Appointment!]!
    appointment(id: ID!): Appointment
  }

  extend type Mutation {
    addAppointment(input: AppointmentInput!): Appointment!

    updateAppointment(
      id: ID!
      input: AppointmentInput!
    ): Appointment!

    cancelAppointment(id: ID!): Appointment!

    deleteAppointment(id: ID!): Boolean!
  }

`;

export default appointmentTypeDefs;