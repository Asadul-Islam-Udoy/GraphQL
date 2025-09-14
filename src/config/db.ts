import mongoose from "mongoose";
import { seedDatabase } from "../seeder/seed.js";

const connectDB=async()=>{
  try{
    await mongoose.connect(process.env.MONGO_URL!);
    seedDatabase();
    console.log('database connection successfully!');
 
  }
  catch(error:any){
    console.error("❌ MongoDB connection error:", error);
    process.exit(1);
  }
}

export default connectDB