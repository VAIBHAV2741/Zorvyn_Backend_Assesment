import { z } from "zod";

// 👤 User Validation
export const createUserSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email"),
  role: z.enum(["VIEWER", "ANALYST", "ADMIN"]),
});

// 💰 Financial Record Validation
export const createRecordSchema = z.object({
  amount: z.number().positive("Amount must be greater than 0"),
  type: z.enum(["INCOME", "EXPENSE"]),
  category: z.string().min(2, "Category must be at least 2 characters"),
  date: z.string(), // ISO string expected
  createdBy: z.string(),
});