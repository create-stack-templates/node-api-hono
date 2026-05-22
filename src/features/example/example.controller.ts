import type { Context } from "hono";
import { exampleService } from "./example.service.js";
import { success, created } from "../../shared/utils/response.js";

export const exampleController = {
  getAll(c: Context) {
    const examples = exampleService.getAll();
    return success(c, examples);
  },

  getById(c: Context) {
    const id = c.req.param("id");
    const example = exampleService.getById(id);
    return success(c, example);
  },

  async create(c: Context) {
    const body = await c.req.json();
    const example = exampleService.create(body);
    return created(c, example);
  },
};
