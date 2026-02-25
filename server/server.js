require("dotenv").config();
const express = require("express");
const http = require("http");
const cors = require("cors");
const { ApolloServer } = require("@apollo/server");
const { expressMiddleware } = require("@apollo/server/express4");
const { WebSocketServer } = require("ws");
const { useServer } = require("graphql-ws/use/ws");

const connectToDB = require("./database/db");
const typeDefs = require("./graphql/schema");
const resolvers = require("./graphql/resolvers");
const path = require("path");
const { makeExecutableSchema } = require("@graphql-tools/schema");

async function startServer() {
  await connectToDB();

  const app = express();
  app.use(cors());
  app.use(express.json());

  const httpServer = http.createServer(app);

  const schema = makeExecutableSchema({ typeDefs, resolvers });

  const apolloServer = new ApolloServer({
    schema,
  });

  await apolloServer.start();

  app.use("/graphql", expressMiddleware(apolloServer));

  const wsServer = new WebSocketServer({
    server: httpServer,
    path: "/graphql",
  });

  useServer({ schema }, wsServer);

  httpServer.listen(process.env.PORT || 4000, () => {
    console.log(
      `Server running at http://localhost:${process.env.PORT}/graphql`,
    );
  });
}

startServer();
