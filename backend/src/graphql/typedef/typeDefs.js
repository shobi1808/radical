import customerTypeDefs from "./customerTypeDefs.js";
import staffTypeDefs from "./staffTypeDefs.js";
import appointmentTypeDefs from "./appointmentTypeDefs.js";

const baseTypeDefs = `#graphql

  type Query {
    hello: String
    serverStatus: String
  }

  type Mutation {
    _empty: Boolean
  }

`;

const typeDefs = [
  baseTypeDefs,
  customerTypeDefs,
  staffTypeDefs,
  appointmentTypeDefs,
];

export default typeDefs;