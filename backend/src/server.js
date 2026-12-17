
import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import { ApolloServer } from "@apollo/server";
import { expressMiddleware } from "@as-integrations/express5";

import sequelize from "./config/Database.js";

import "./model/index/index.js";

import typeDefs from "./graphql/typedef/typeDefs.js";
import resolvers from "./graphql/resolver/resolver.js";

dotenv.config();

const app = express();

const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "Appointment Management Backend is running",
  });
});

const apolloServer = new ApolloServer({
  typeDefs,
  resolvers,
});

const startServer = async () => {
  try {
    await sequelize.authenticate();

    console.log("MySQL database connected successfully");

    await sequelize.sync();

    console.log("Database tables synchronized successfully");

    await apolloServer.start();

    console.log("Apollo GraphQL Server started successfully");

    app.use("/graphql", expressMiddleware(apolloServer));

    app.listen(PORT, () => {
      console.log(`Server running at http://localhost:${PORT}`);
      console.log(`GraphQL running at http://localhost:${PORT}/graphql`);
    });

  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
};

startServer();
