import 'dotenv/config';
import app from './app.js';
import connectDB from './config/db.js';
import { ApolloServer } from 'apollo-server-express';
import typeDefs from './graphql/schema.js';
import resolvers from './graphql/resolvers.js';

const startServer = async (app:any) => {
  // Connect DB
  await connectDB();

  // Create Apollo Server
  const server = new ApolloServer({ typeDefs, resolvers });
  await server.start();

  // Apply Apollo middleware
  server.applyMiddleware({ app, path: '/graphql' });

  // Start Express
  const PORT = process.env.PORT || 9000;
  app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
    console.log(`GraphQL endpoint at http://localhost:${PORT}/graphql`);
  });
};

startServer(app);
