import User,{IUser} from "../models/User.js";

export const getAllUsers = async():Promise<IUser[]> => User.find().populate('products');

export const getUserById = async(id:string):Promise<IUser|null>=>User.findById(id).populate('products');

export const getUserByEmail = async(email:string):Promise<IUser|null>=>User.findOne({email:email}).populate('products');

export const createUser = async(data:{name:string,email:string,password:string,age?:number})=> new User(data).save();