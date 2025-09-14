import Product, { IProduct } from "../models/Product.js";
import User from "../models/User.js";
import { Types } from "mongoose";
export const getAllProducts = async (): Promise<IProduct[]> => Product.find().populate("user");
export const getProductById = async (id: string): Promise<IProduct | null> => Product.findById(id).populate("user");
export const getProductsByUserId = async (userId: string) => {
  return await Product.find({ user: userId });
};
export const createProduct = async (data: { name: string; price: number; description?: string; user: string }):Promise<IProduct> => {
  const userId = new Types.ObjectId(data.user)
  const product:any = new Product({...data,user:userId});
  await product.save();
  const user = await User.findById(userId);
  if (user) {
    user.products.push(product._id);
    await user.save();
  }
  return product;
};
