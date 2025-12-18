import { HTTPException } from "hono/http-exception";
import { prismaClient } from "../application/database";
import {
  ShortenUrlRequest,
  ShortenUrlResponse,
  ShortenUrlUpdateRequest,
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

    const shorted = await prismaClient.shortUrl.create({
      data: {
        originalUrl: request.originalUrl,
        userId: request.userId,
        shortCode: shortUrlCode,
      },
    });

    return {
      id: shorted.id,
      originalUrl: shorted.originalUrl,
      shortUrl: `https://short.url/${shortUrlCode}`,
      createdAt: shorted.createdAt,
    };
  }

  static async getUserShortenedUrls(
    userId: string
  ): Promise<ShortenUrlResponse[]> {
    const urls = await prismaClient.shortUrl.findMany({
      where: { userId },
    });

    console.log("Retrieved URLs:", urls);

    return urls.map((url) => ({
      id: url.id,
      originalUrl: url.originalUrl,
      shortUrl: `https://short.url/${url.shortCode}`,
      createdAt: url.createdAt,
    }));
  }

  static async updateShortUrl(
    request: ShortenUrlUpdateRequest
  ): Promise<ShortenUrlResponse> {
    request = ShortenURLValidation.UPDATE.parse(
      request
    ) as ShortenUrlUpdateRequest;

    const shortUrl = await prismaClient.shortUrl.findFirst({
      where: {
        id: request.shortenUrlId,
        userId: request.userId,
      },
    });

    if (!shortUrl) {
      throw new HTTPException(404, { message: "Short URL not found" });
    }

    const newShortCode = generateShortUrlCode(request.newShortCode);

    // Check for duplicate short code
    const existing = await prismaClient.shortUrl.findUnique({
      where: { shortCode: newShortCode },
    });

    if (existing && existing.id !== shortUrl.id) {
      throw new HTTPException(409, {
        message: "New short code already in use",
      });
    }

    const updated = await prismaClient.shortUrl.update({
      where: { id: shortUrl.id },
      data: {
        shortCode: newShortCode,
        originalUrl: request.newOriginalUrl || shortUrl.originalUrl,
      },
    });

    return {
      id: shortUrl.id,
      originalUrl: updated.originalUrl,
      shortUrl: `https://short.url/${newShortCode}`,
      createdAt: updated.createdAt,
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
