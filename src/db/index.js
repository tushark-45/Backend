import mongoose from "mongoose";
import {DB_NAME} from "../constants.js";

const connectDB = async()=>{
    try{
        const connectionInstance = await mongoose.connect
        (`${process.env.MONGODB_URI} / ${DB_NAME}`)

        console.log(`\n MongoDB connected !! DB HOST: ${connectionInstance.connection.host}`)
    }
    catch(error){
        console.log("Mongodb connection error: ", error);
        process.exit(1)
    }
}
export default connectDB; 

// import mongoose from "mongoose";
// import { DB_NAME } from "../constants.js";

// const connectDB = async () => {
//     try {
//         console.log("Connecting to MongoDB...");

//         const uri = process.env.MONGODB_URI.trim();

//         const connectionInstance = await mongoose.connect(
//             `${uri}/${DB_NAME}`,
//             {
//                 serverSelectionTimeoutMS: 10000
//             }
//         );

//         console.log("MongoDB connected successfully!");
//         console.log("Database:", connectionInstance.connection.name);
//         console.log("Host:", connectionInstance.connection.host);

//         return connectionInstance;

//     } catch (error) {
//         console.log("MongoDB connection error:", error.message);
//         throw error;
//     }
// };

// export default connectDB;
