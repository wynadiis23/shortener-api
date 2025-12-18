import z, { ZodType } from "zod";

export class ShortenURLValidation {
  static readonly SHORTEN: ZodType = z.object({
    originalUrl: z.string().url(),
    customAlias: z.string().min(3).max(30).optional(),
  });
}
