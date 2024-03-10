import express from "express";
import cors from "cors";
import "dotenv/config";
// import dotenv from "dotenv";
import bodyParser from "body-parser";
import { authRouter } from "./routes/authRoutes.js";
import { connectDb } from "./config/dbConnection.js";
import { errorHandler } from "./middleware/errorHandler.js";
import { inquiryRouter } from "./routes/inquiryRoutes.js";

// dotenv.config();
connectDb();
const app = express();

const port = process.env.PORT || 8081;

app.use(cors());

app.use(express.json());

app.use(bodyParser.json());

app.use(express.urlencoded({ extended: true }));

app.use(bodyParser.urlencoded({ extended: false }));

// router
app.use("/api", authRouter);
app.use("/api/inquiry", inquiryRouter);

app.use(errorHandler);

app.listen(port, () => {
  console.log(`server is runnig on ${port}`);
});
