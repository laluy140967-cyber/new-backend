import mongoose from "mongoose";

  export const connectDB=async()=>{
    try{
        
      await mongoose.connect("mongodb://localhost:27017/newbackend")
        console.log("database is connected")
    }
    catch(error){
        console.log("database is not connected", error.message)
    }
}



