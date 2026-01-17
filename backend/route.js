import express from 'express';
import User from './user-models.js';


const Router=express.Router();

Router.route('/adduser').post(async(req,res)=>{
   try {
     console.log("REQ BODY 👉", req.body);
    const {name,email}=req.body;
    const user=await User.create({name,email});
    res.status(201).json({
        success:true,
        message:"User added successfully",
        user,
    });
   } catch (error) {
    res.status(500).json({
        success:false,
        message:"Failed to add user",
        error:error.message,
    });
    
   }
});
export default Router;