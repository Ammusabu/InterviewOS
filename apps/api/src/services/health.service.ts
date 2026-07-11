import { AppError } from "../errors/AppError.js";

export function getHealthStatus() {
    return {
      status: "ok",
    };
  }