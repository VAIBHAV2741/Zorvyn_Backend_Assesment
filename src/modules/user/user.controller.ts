import { Request, Response } from "express";
import * as userService from "./user.service";
import { createUserSchema } from "../../utils/validation";

export const createUser = async (req: Request, res: Response) => {
  try {
    // Validate input using Zod
    const validatedData = createUserSchema.parse(req.body);

    const user = await userService.createUserService(validatedData);

    res.status(201).json(user);
  } catch (error: any) {
    if (error.code === "P2002") {
      return res.status(400).json({
        message: "Email already exists",
      });
    }

    res.status(400).json({
      message: error.errors?.[0]?.message || error.message,
    });
  }
};

export const getUsers = async (req: Request, res: Response) => {
  try {
    const users = await userService.getUsersService();
    res.json(users);
  } catch (error: any) {
    res.status(500).json({
      message: error.message || "Server error",
    });
  }
};

export const updateUser = async (req: Request, res: Response) => {
  try {
    const user = await userService.updateUserService(
      req.params.id as string,
      req.body
    );

    res.json(user);
  } catch (error: any) {
    if (error.code === "P2002") {
      return res.status(400).json({
        message: "Email already exists",
      });
    }

    res.status(400).json({
      message: error.errors?.[0]?.message || error.message,
    });
  }
};