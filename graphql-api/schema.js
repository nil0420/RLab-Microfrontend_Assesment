// graphql-api/schema.js
module.exports = `
  type Customer {
    id: ID!
    name: String!
    email: String!
  }

  type Account {
    id: ID!
    customerId: ID!
    type: String!
    balance: Int!
    bankName: String!
    currency: String!
  }

  type Transaction {
    id: ID!
    accountId: ID!
    type: String!
    amount: Int!
    description: String
    date: String!
  }

  type Query {
    allCustomers: [Customer]
    allAccounts: [Account]
    allTransactions: [Transaction]
  }
`;
