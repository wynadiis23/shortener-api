export type ShortenUrlRequest = {
  originalUrl: string;
  userId: string;
  customAlias?: string;
};

export type ShortenUrlResponse = {
  shortUrl: string;
};
