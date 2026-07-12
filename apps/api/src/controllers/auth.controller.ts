import { Request, Response } from "express";
import { successResponse } from "../helpers/response.js";
import {
  registerUser,
  loginUser,
} from "../services/auth.service.js";

export async function register(
  req: Request,
  res: Response
): Promise<void> {
  const result = await registerUser(req.body);

  res.status(201).json(result);
}

export async function login(
  req: Request,
  res: Response
): Promise<void> {
  const result = await loginUser(req.body);

  successResponse(
    res,
    200,
    result.message,
    {
      accessToken: result.accessToken,
      user: result.user,
    }
  );
}