import { Router } from "express";
import { register } from "../controllers/auth.controller.js";
import { validate } from "../middlewares/validate.middleware.js";
import { registerSchema } from "../validations/register.validation.js";

const authRouter = Router();

authRouter.post(
  "/register",
  validate(registerSchema),
  register
);

export default authRouter;