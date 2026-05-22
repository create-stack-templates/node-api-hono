import type { Example, CreateExampleDto } from "./example.dto.js";

const examples: Example[] = [
  {
    id: "1",
    name: "Example 1",
    description: "This is the first example",
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: "2",
    name: "Example 2",
    description: "This is the second example",
    createdAt: new Date(),
    updatedAt: new Date(),
  },
];

let nextId = 3;

export const exampleRepository = {
  findAll(): Example[] {
    return examples;
  },

  findById(id: string): Example | undefined {
    return examples.find((e) => e.id === id);
  },

  create(data: CreateExampleDto): Example {
    const example: Example = {
      id: String(nextId++),
      ...data,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    examples.push(example);
    return example;
  },
};
