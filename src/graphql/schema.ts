// graphql/schema.js
import { gql } from "apollo-server-express";

export default gql`
  type User {
    id: ID!
    name: String!
    email: String!
    age: Int
    products: [Product!]
  }

  type Product {
    id: ID!
    name: String!
    description: String
    price: Float!
    category: String!
    stock: Int!
    user: User!
  }

  type AuthPayload {
    token: String!
    user: User!
  }

  input UserInput {
    name: String!
    email: String!
    password: String!
    age: Int
  }

  input ProductInput {
    name: String!
    description: String
    price: Float!
    category: String!
    stock: Int!
    user: ID!
  }

  type Query {
    users: [User!]!
    user(id: ID!): User
    products: [Product!]!
    product(id: ID!): Product
  }

  type Mutation {
    createUser(input: UserInput!): User!
    login(email: String!, password: String!): AuthPayload!
    createProduct(input: ProductInput!): Product!
  }
`;
