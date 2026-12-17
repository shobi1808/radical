const staffTypeDefs = `#graphql

  type Staff {
    id: ID!
    name: String!
    email: String!
    phone: String!
    role: String!
  }

  input StaffInput {
    name: String!
    email: String!
    phone: String!
    role: String!
  }

  extend type Query {
    staff: [Staff!]!
    staffMember(id: ID!): Staff
  }

  extend type Mutation {
    addStaff(input: StaffInput!): Staff!
    updateStaff(id: ID!, input: StaffInput!): Staff!
    deleteStaff(id: ID!): Boolean!
  }

`;

export default staffTypeDefs;