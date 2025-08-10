import { z } from "zod";

// 🎯 Base schema ใช้ร่วมกัน
export const baseAuthSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, "Email is required")
    .email({ message: "Invalid email address." }),
  password: z
    .string()
    .min(6, { message: "Password must be at least 6 characters." }),
});

// ✅ Sign In schema
export const signInSchema = baseAuthSchema;

// ✅ Sign Up schema
export const signUpSchema = baseAuthSchema.extend({
  name: z.string().trim().min(1, "Name is required"),
});

export type SignInData = z.infer<typeof signInSchema>;
export type SignUpData = z.infer<typeof signUpSchema>;
