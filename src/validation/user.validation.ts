import { z, ZodType } from "zod";

export class UserValidation {
  static readonly REGISTER: ZodType = z.object({
    email: z.email(),
    password: z.string().min(6),
    username: z.string().min(3).max(30),
  });

  static readonly LOGIN: ZodType = z.object({
    email: z.email(),
    password: z.string().min(6),
  });

  static readonly TOKEN: ZodType = z.string().min(1);

  static readonly UPDATE: ZodType = z.object({
    password: z.string().min(6).optional(),
    name: z.string().min(3).max(30).optional(),
  });
}
