import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import dbconnect from './config/Db.js';
import authRoutes from './Routes/authRoutes.js';
import adminRoutes from './Routes/adminRoutes.js';
import helmet from 'helmet';




//app intiation
const app=express();

//middlewares
app.use(helmet())
app.use(express.json())
app.use(cookieParser())
app.use(cors({
    origin:true,
    credentials:true
}))

//database connection 
dbconnect();

//routes are here
app.use('/api/auth', authRoutes);
app.use('/api/admin', adminRoutes);

export default app











