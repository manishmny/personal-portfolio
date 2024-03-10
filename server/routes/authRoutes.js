import { Router } from "express";
import {
  currentAdmin,
  forgotPassword,
  loginAdmin,
  resetPassword,
  updatePassword,
  verifyToken,
} from "../controllers/authController.js";
import { validateToken } from "../middleware/validateTokenHandler.js";
import {
  forgotPasswordSchema,
  loginSchema,
  resetPasswordSchema,
  updatePasswordSchema,
  validateRequest,
} from "../middleware/validateRequest.js";

export const authRouter = Router();

authRouter.post("/login", validateRequest(loginSchema), loginAdmin);
authRouter.get("/current", validateToken, currentAdmin);
authRouter.put(
  "/update-password",
  validateRequest(updatePasswordSchema),
  validateToken,
  updatePassword
);
authRouter.post(
  "/forgot-password",
  validateRequest(forgotPasswordSchema),
  forgotPassword
);
authRouter.get("/reset-password/:id/:token", verifyToken);
authRouter.post(
  "/reset-password/:id/:token",
  validateRequest(resetPasswordSchema),
  resetPassword
);
