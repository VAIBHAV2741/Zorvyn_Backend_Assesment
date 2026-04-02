import * as userRepo from "./user.repository";
import { CreateUserInput, UpdateUserInput } from "./user.types";

export const createUserService = async (data: CreateUserInput) => {
  // Example business rule
  if (!data.email.includes("@")) {
    throw new Error("Invalid email format");
  }

  return userRepo.createUser(data);
};

export const getUsersService = async () => {
  return userRepo.getAllUsers();
};

export const updateUserService = async (
  id: string,
  data: UpdateUserInput
) => {
  return userRepo.updateUser(id, data);
};