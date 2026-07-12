import { Response } from "express";
import { AuthRequest } from "../middlewares/auth.middleware.js";

export function getProfile(
  req: AuthRequest,
  res: Response
): void {
  res.json({
    message: "Protected route accessed",
    userId: req.userId,
  });
}