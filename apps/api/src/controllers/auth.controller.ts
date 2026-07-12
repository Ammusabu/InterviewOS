import { Request, Response } from "express";
import { registerUser } from "../services/auth.service.js";

export async function register(
  req: Request,
  res: Response
): Promise<void> {
  const result = await registerUser(req.body);

  res.status(201).json(result);
}