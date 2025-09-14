import * as userService from '../services/UserService.js';

export const userController = {
    getUsers:async(req:any,res:any)=>{
        const users = await userService.getAllUsers();
        res.json(users);
    },

    getUser:async(req:any,res:any)=>{
        const user = await userService.getUserById(req.params.id);
        res.json(user)
    },

    createUser:async(req:any,res:any)=>{
       const user = await userService.createUser(req.body); 
       res.json(user);
    }
}