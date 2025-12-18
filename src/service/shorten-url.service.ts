import { HTTPException } from "hono/http-exception";
import { prismaClient } from "../application/database";
import {
  ShortenUrlRequest,
  ShortenUrlResponse,
} from "../model/shorten-url.model";
import { ShortenURLValidation } from "../validation/shorten-url.validation";

export class ShortenURLService {
  static async shorten(
    request: ShortenUrlRequest
  ): Promise<ShortenUrlResponse> {
    request = ShortenURLValidation.SHORTEN.parse(request) as ShortenUrlRequest;

    const shortUrlCode = generateShortUrlCode(request.customAlias);

    // find duplicate short code
    const existing = await prismaClient.shortUrl.findUnique({
      where: { shortCode: shortUrlCode },
    });

    if (existing) {
      throw new HTTPException(409, { message: "Custom alias already in use" });
    }

    await prismaClient.shortUrl.create({
      data: {
        originalUrl: request.originalUrl,
        userId: request.userId,
        shortCode: shortUrlCode,
      },
    });

    return {
      shortUrl: `https://short.url/${shortUrlCode}`,
    };
  }
}

function generateShortUrlCode(customAlias?: string): string {
  if (customAlias) {
    return customAlias;
  }
  // Simple random code generation (for demonstration purposes)
  return Math.random().toString(36).substring(2, 8);
}
