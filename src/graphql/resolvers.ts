import * as userService from "../services/UserService.js";
import * as productService from "../services/ProductService.js";

const SECRET = process.env.JWT_SECRET || "supersecret";

const resolvers = {
  Query: {
    users: async () => userService.getAllUsers(),
    user: async (_: any, { id }: { id: string }) => userService.getUserById(id),
    products: async () => productService.getAllProducts(),
    product: async (_: any, { id }: { id: string }) => productService.getProductById(id),
  },

  Mutation: {
    createUser: async (_: any, { input }: any) => userService.createUser(input),

    login: async (_: any, { email, password }: { email: string; password: string }) => {
      const user = await userService.getUserByEmail(email);
      if (!user) throw new Error("User not found");
      const valid = await user.comparePassword(password);
      if (!valid) throw new Error("Invalid password");
      return { user };
    },

    createProduct: async (_: any, { input }: any) => productService.createProduct(input),
  },

  User: {
    products: async (parent: any) => productService.getProductsByUserId(parent.id),
  },

  Product: {
    user: async (parent: any) => userService.getUserById(parent.user),
  },
};

export default resolvers;
