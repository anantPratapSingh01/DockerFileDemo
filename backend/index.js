import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import connectDB from './conecctdb.js';
import dotenv from 'dotenv';
import Router from './route.js';

dotenv.config();

const app =express();

const PORT = 5000;

app.use(cors());
app.use(express.json());
app.use('/api/v1/demo',Router);



connectDB().then(()=>{
app.listen(PORT, ()=>{
    console.log(`Server is running on port ${PORT}`);
});
}).catch((error)=>{
    console.error('Failed to connect to the database:', error);
});
