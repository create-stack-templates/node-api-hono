import type { Context } from "hono";
import type { ApiResponse } from "../../core/types/index.js";

export function success<T>(c: Context, data: T, statusCode: number = 200) {
  const body: ApiResponse<T> = { success: true, data };
  return c.json(body, statusCode as any);
}

export function created<T>(c: Context, data: T) {
  return success(c, data, 201);
}

export function error(c: Context, message: string, statusCode: number = 500) {
  const body: ApiResponse<never> = { success: false, message };
  return c.json(body, statusCode as any);
}
