import { Router } from "express";
import { authenticate } from "../middlewares/auth.middleware.js";
import { getProfile } from "../controllers/user.controller.js";

const router = Router();

router.get("/me", authenticate, getProfile);

export default router;