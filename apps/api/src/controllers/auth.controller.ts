import { Request, Response } from "express";
import { registerUser } from "../services/auth.service.js";

export function register(
  req: Request,
  res: Response
): void {
  const result = registerUser(req.body);

  res.status(200).json(result);
}