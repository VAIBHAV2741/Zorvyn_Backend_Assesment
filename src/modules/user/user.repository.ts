import prisma from "../../config/db";
import { CreateUserInput, UpdateUserInput } from "./user.types";

export const createUser = async (data: CreateUserInput) => {
  return prisma.user.create({ data });
};

export const getAllUsers = async () => {
  return prisma.user.findMany();
};

export const updateUser = async (id: string, data: UpdateUserInput) => {
  return prisma.user.update({
    where: { id },
    data,
  });
};