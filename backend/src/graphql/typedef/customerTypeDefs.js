
const customerTypeDefs = `#graphql

  type Customer {
    id: ID!
    name: String!
    email: String!
    phone: String!
    address: String
  }

  input CustomerInput {
    name: String!
    email: String!
    phone: String!
    address: String
  }

  extend type Query {
    customers: [Customer!]!
    customer(id: ID!): Customer
  }

  extend type Mutation {
    addCustomer(input: CustomerInput!): Customer!
    updateCustomer(id: ID!, input: CustomerInput!): Customer!
    deleteCustomer(id: ID!): Boolean!
  }

`;

export default customerTypeDefs;
