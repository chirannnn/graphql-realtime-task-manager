const { gql } = require("graphql-tag");

const typeDefs = gql`
  type Task {
    id: ID!
    title: String!
    completed: Boolean!
  }

  type Query {
    tasks: [Task!]!
  }

  type Mutation {
    createTask(title: String!): Task
    toggleTask(id: ID!): Task
    deleteTask(id: ID!): Boolean
  }

  type Subscription {
    taskCreated: Task
    taskUpdated: Task
    taskDeleted: ID
  }
`;

module.exports = typeDefs;
