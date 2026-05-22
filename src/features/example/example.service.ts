import { AppError } from "../../shared/errors/app-error.js";
import type { CreateExampleDto } from "./example.dto.js";
import { exampleRepository } from "./example.repository.js";

export const exampleService = {
  getAll() {
    return exampleRepository.findAll();
  },

  getById(id: string) {
    const example = exampleRepository.findById(id);
    if (!example) {
      throw AppError.notFound(`Example with id '${id}' not found`);
    }
    return example;
  },

  create(data: CreateExampleDto) {
    if (!data.name || !data.description) {
      throw AppError.badRequest("Name and description are required");
    }
    return exampleRepository.create(data);
  },
};
