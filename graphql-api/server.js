const express = require("express");
const cors = require("cors");
const { graphqlHTTP } = require("express-graphql");
const { buildSchema } = require("graphql"); // ✅ Add this
const typeDefs = require("./schema"); // ✅ renamed to typeDefs for clarity
const db = require("./db");

const app = express();

// ✅ Enable CORS for all origins
app.use(cors());

// ✅ Convert string typeDefs into GraphQLSchema object
const schema = buildSchema(typeDefs);

// ✅ Your resolvers
const root = {
  allCustomers: () => db.customers,
  allAccounts: () => db.accounts,
  allTransactions: () => db.transactions,
};

// ✅ Connect GraphQL middleware
app.use(
  "/graphql",
  graphqlHTTP({
    schema,
    rootValue: root,
    graphiql: true,
  })
);

// ✅ Start server
app.listen(4000, () => {
  console.log("GraphQL server running on http://localhost:4000/graphql");
});
