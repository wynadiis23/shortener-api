import z, { ZodType } from "zod";

export class ShortenURLValidation {
  static readonly SHORTEN: ZodType = z.object({
    originalUrl: z.url(),
    userId: z.cuid(),
    customAlias: z.string().min(3).max(30).optional(),
  });

  static readonly UPDATE: ZodType = z.object({
    userId: z.cuid(),
    shortenUrlId: z.cuid(),
    newShortCode: z.string().min(3).max(30),
    newOriginalUrl: z.url().optional(),
  });
}
