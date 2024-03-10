import mongoose from "mongoose";
import "dotenv/config";

export const connectDb = async () => {
  try {
    mongoose.set("strictQuery", true);
    const content = await mongoose.connect(process.env.CONNECTION_STRING);
    console.log("connect to db");
  } catch (error) {
    console.log(error);
  }
};
