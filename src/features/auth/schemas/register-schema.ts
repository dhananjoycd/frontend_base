import { z } from "zod";

import {
  checkboxTrueSchema,
  emailSchema,
  fullNameSchema,
  passwordSchema,
} from "@/lib/validations/common";

export const registerSchema = z
  .object({
    fullName: fullNameSchema,
    email: emailSchema,
    password: passwordSchema,
    confirmPassword: passwordSchema,
    acceptTerms: checkboxTrueSchema,
  })
  .refine((values) => values.password === values.confirmPassword, {
    message: "Passwords must match.",
    path: ["confirmPassword"],
  });

export type RegisterFormValues = z.infer<typeof registerSchema>;
