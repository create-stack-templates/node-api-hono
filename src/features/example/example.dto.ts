export interface Example {
  id: string;
  name: string;
  description: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateExampleDto {
  name: string;
  description: string;
}
