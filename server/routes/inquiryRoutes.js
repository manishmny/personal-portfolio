import { Router } from "express";
import { inquirySchema, validateRequest } from "../middleware/validateRequest.js";
import { validateToken } from "../middleware/validateTokenHandler.js";
import { createInquiry, getInquiry } from "../controllers/inquiryController.js";

export const inquiryRouter = Router();

inquiryRouter
  .post("/", validateRequest(inquirySchema), createInquiry)
  .get("/", validateToken, getInquiry);
