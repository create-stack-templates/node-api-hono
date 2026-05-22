import { Hono } from "hono";
import { exampleController } from "./example.controller.js";

const exampleRoutes = new Hono();

exampleRoutes.get("/", (c) => exampleController.getAll(c));
exampleRoutes.get("/:id", (c) => exampleController.getById(c));
exampleRoutes.post("/", (c) => exampleController.create(c));

export { exampleRoutes };
