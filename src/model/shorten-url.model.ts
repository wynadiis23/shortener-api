export type ShortenUrlRequest = {
  originalUrl: string;
  userId: string;
  customAlias?: string;
};

export type ShortenUrlUpdateRequest = {
  userId: string;
  shortenUrlId: string;
  newShortCode: string;
  newOriginalUrl?: string;
};

export type ShortenUrlResponse = {
  id: string;
  originalUrl: string;
  shortUrl: string;
  createdAt: Date;
};
