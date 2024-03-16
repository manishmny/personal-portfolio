import express from "express";
import cors from "cors";
import { dirname, join } from "path";
import { fileURLToPath } from "url";
import "dotenv/config";
import { authRouter } from "./routes/authRoutes.js";
import { connectDb } from "./config/dbConnection.js";
import { errorHandler } from "./middleware/errorHandler.js";
import { inquiryRouter } from "./routes/inquiryRoutes.js";
import { validateApiKey } from "./middleware/validateApiKey.js";

connectDb();

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();

const port = process.env.PORT || 8081;

app.use(cors());

app.use(express.json());

// router
app.use("/api", validateApiKey, authRouter);

app.use("/api/inquiry", validateApiKey, inquiryRouter);

app.use(errorHandler);

app.use(express.static(join(__dirname, "..", "client", "dist")));

app.get("/*", (req, res) => {
  res.sendFile(join(__dirname, "..", "client", "dist", "index.html"));
});

app.listen(port, () => {
  console.log(`server is runnig on ${port}`);
});
