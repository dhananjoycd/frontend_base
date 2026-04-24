import { z } from "zod";

import { emailSchema } from "@/lib/validations/common";

export const forgotPasswordSchema = z.object({
  email: emailSchema,
});

export type ForgotPasswordFormValues = z.infer<typeof forgotPasswordSchema>;
