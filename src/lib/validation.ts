import { z } from "zod";

export const loginValidation = z.object({
    email: z.string().email("Invalid email address"),
    password: z.string().min(1, "Password is required")
    .refine((val) => val.length >= 8, {
      message: "Password must be at least 8 characters",
    }),
});

export const editProductValidation = z.object({
  name: z.string().min(1, "Name is required"),
  description: z.string().optional(),
  price: z.number("Price must be a number").refine(val => !isNaN(val), { message: "Price must be a number" }),
  stock: z
    .number("Stock must be a number")
    .int("Stock must be an integer")
    .min(0, "Stock must be at least 0"),
});

export const addProductValidation = z.object({
  name: z.string().min(1, "Name is required"),
  description: z.string().optional(),
  price: z.number("Price must be a number").refine(val => !isNaN(val), { message: "Price must be a number" }),
  stock: z
    .number("Stock must be a number")
    .int("Stock must be an integer")
    .min(0, "Stock must be at least 0"),
});