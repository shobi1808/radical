import customerResolver from "./customerResolver.js";
import staffResolver from "./staffResolver.js";
import appointmentResolver from "./appointmentResolver.js";

const resolvers = {
  Query: {
    hello: () => "Hello from GraphQL",

    serverStatus: () =>
      "Appointment Management Server is running",

    ...customerResolver.Query,
    ...staffResolver.Query,
    ...appointmentResolver.Query,
  },

  Mutation: {
    ...customerResolver.Mutation,
    ...staffResolver.Mutation,
    ...appointmentResolver.Mutation,
  },

  Appointment: appointmentResolver.Appointment,
};

export default resolvers;