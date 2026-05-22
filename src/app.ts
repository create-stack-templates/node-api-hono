import { Hono } from "hono";
import { logger } from "hono/logger";
import { cors } from "hono/cors";
import { exampleRoutes } from "./features/example/index.js";
import { errorHandler } from "./shared/middleware/error-handler.js";
import { notFound } from "./shared/middleware/not-found.js";

const app = new Hono();

// Built-in middleware
app.use("*", logger());
app.use("*", cors());

// Health check
app.get("/health", (c) => c.json({ status: "ok" }));

// Feature routes
app.route("/api/examples", exampleRoutes);

// Error handling
app.onError(errorHandler);
app.notFound(notFound);

export { app };
