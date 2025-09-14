import mongoose from "mongoose";
import bcrypt from "bcrypt";
import * as productService from "../services/ProductService.js";
import * as userService from "../services/UserService.js";

export const seedDatabase = async () => {
  try {
    const users = await userService.getAllUsers();
    const products = await productService.getAllProducts();

    let defaultUser: any;

    // 1️⃣ Create default user
    if (users.length === 0) {
      const userData = {
        name: "Admin",
        email: "admin@gmail.com",
        password: 'Password@123',
        age: 30,
      };
      defaultUser = await userService.createUser(userData);
      console.log("✅ Default user created:", defaultUser.email);
    } else {
      defaultUser = users[0]; // reuse existing user
    }

    // 2️⃣ Create default products
    if (products.length === 0) {
      const productsData = [
        {
          name: "Laptop",
          description: "High performance laptop",
          price: 1200,
          category: "Electronics",
          stock: 10,
          user: defaultUser._id,
        },
        {
          name: "Smartphone",
          description: "Latest model smartphone",
          price: 800,
          category: "Electronics",
          stock: 20,
          user: defaultUser._id,
        },
        {
          name: "Book",
          description: "Learn TypeScript",
          price: 25,
          category: "Books",
          stock: 50,
          user: defaultUser._id,
        },
      ];

      for (const product of productsData) {
        await productService.createProduct(product);
      }
      console.log("✅ Default products created");
    }
  } catch (error) {
    console.error("❌ Seeding error:", error);
  }
};
