import { z } from "zod";

export const emailSchema = z
  .string()
  .trim()
  .min(1, "Email is required.")
  .email("Enter a valid email address.");

export const passwordSchema = z
  .string()
  .min(8, "Password must be at least 8 characters.");

export const fullNameSchema = z
  .string()
  .trim()
  .min(2, "Enter at least 2 characters.")
  .max(80, "Keep this under 80 characters.");

export const checkboxTrueSchema = z
  .boolean()
  .refine((value) => value === true, "This field must be accepted.");

export const optionalTextSchema = z.string().trim().optional();
