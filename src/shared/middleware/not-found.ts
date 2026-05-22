import type { Context } from "hono";

export function notFound(c: Context) {
  return c.json(
    { success: false, message: `Route not found: ${c.req.method} ${c.req.path}` },
    404
  );
}
