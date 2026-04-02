export type Role = "VIEWER" | "ANALYST" | "ADMIN";

export interface CreateUserInput {
  name: string;
  email: string;
  role: Role;
}

export interface UpdateUserInput {
  name?: string;
  role?: Role;
  status?: "ACTIVE" | "INACTIVE";
}