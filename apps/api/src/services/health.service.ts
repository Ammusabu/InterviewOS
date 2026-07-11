import { AppError } from "../errors/AppError.js";

export function getHealthStatus() {
  throw new AppError("Health service unavailable", 503);
}