import "dotenv/config"
import mongoose from "mongoose";



const dbconnect=async()=>{
    try{
        const conn=await mongoose.connect(process.env.DB_URL)
        console.log(`MongoDB Connected sucessfully... ${conn.connection.host}`);
    }catch(e){
        console.log("error during connect with mogodb",e)
        process.exit(1);

    }
}

export default dbconnect;