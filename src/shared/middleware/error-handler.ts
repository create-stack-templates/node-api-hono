import type { Context } from "hono";
import { AppError } from "../errors/app-error.js";

export function errorHandler(err: Error, c: Context) {
  if (err instanceof AppError) {
    return c.json(
      { success: false, message: err.message },
      err.statusCode as any
    );
  }

  console.error("Unhandled error:", err);

  return c.json({ success: false, message: "Internal server error" }, 500);
}
